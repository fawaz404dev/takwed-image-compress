import { useState } from 'react';
import { SoftwareLogo } from '../assets';

interface AppIconImgProps {
  className?: string;
  size?: number;
}

const AppIconImg = ({ className = '', size = 36 }: AppIconImgProps) => {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`flex-shrink-0 rounded-xl flex items-center justify-center bg-takwed-gradient shadow-md ${className}`}
        style={{ width: size, height: size, minWidth: size }}
        role="img"
        aria-label="Takwed Image Compress"
      >
        <span className="text-white font-black" style={{ fontSize: size * 0.45 }}>T</span>
      </div>
    );
  }

  return (
    <img
      src={SoftwareLogo}
      alt="Takwed Image Compress"
      width={size}
      height={size}
      onError={() => setError(true)}
      className={`rounded-xl object-contain flex-shrink-0 ${className}`}
      style={{ width: size, height: size }}
    />
  );
};

export default AppIconImg;
