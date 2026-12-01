import { constants, promises as fs } from 'fs';
import path from 'path';

export async function outputDirectory(parent: string, name: string) {
  const directory = path.join(parent, name);
  await fs.mkdir(directory, { recursive: true });
  if (!(await fs.lstat(directory)).isDirectory()) {
    throw new Error(`Invalid output directory: ${directory}`);
  }
  return directory;
}

export async function publishFile(stagedFile: string, directory: string, name: string) {
  const { name: base, ext } = path.parse(name);
  for (let attempt = 1; ; attempt++) {
    const suffix = attempt === 1 ? '' : ` (${attempt})`;
    const fileName = `${base.slice(0, 255 - ext.length - suffix.length)}${suffix}${ext}`;
    const destination = path.join(directory, fileName);
    try {
      try {
        // The fully written temporary file becomes visible without replacing an existing entry.
        await fs.link(stagedFile, destination);
      } catch (error) {
        const code = (error as NodeJS.ErrnoException).code;
        if (!code || !['EPERM', 'ENOTSUP', 'ENOSYS', 'EXDEV', 'EMLINK', 'EOPNOTSUPP'].includes(code)) throw error;
        await fs.copyFile(stagedFile, destination, constants.COPYFILE_EXCL);
      }
      return fileName;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
    }
  }
}
