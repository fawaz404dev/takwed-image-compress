/**
 * TakwedLogoImg — loads the correct Takwed logo (light/dark) with fallback.
 */
import { useState } from 'react';
import { TakwedIcon, TakwedLogo, TakwedLogoDark } from '../assets';

interface TakwedLogoImgProps {
  isDark?: boolean;
  icon?: boolean;
  className?: string;
  height?: number;
}

const TakwedLogoImg = ({ isDark = false, icon = false, className = '', height = 40 }: TakwedLogoImgProps) => {
  const [failedSrc, setFailedSrc] = useState<string>();
  const src = icon ? TakwedIcon : isDark ? TakwedLogoDark : TakwedLogo;

  if (failedSrc === src) {
    // Text fallback
    return (
      <div className={`flex items-center gap-2 ${className}`} style={{ height }}>
        <div
          className="bg-takwed-gradient rounded-xl flex items-center justify-center shadow-sm"
          style={{ width: height, height }}
        >
          <span className="text-white font-black" style={{ fontSize: height * 0.5 }}>T</span>
        </div>
        <span className={`font-black gradient-text`} style={{ fontSize: height * 0.4 }}>
          Takwed
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt="Takwed Logo"
      onError={() => setFailedSrc(src)}
      className={`object-contain ${className}`}
      style={{ height, width: 'auto', maxWidth: '100%' }}
    />
  );
};

export default TakwedLogoImg;
