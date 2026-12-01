interface TakwedLogoProps {
  size?: number;
  className?: string;
  variant?: 'gradient' | 'white' | 'green' | 'blue';
}

const TakwedLogo = ({ size = 48, className = '', variant = 'gradient' }: TakwedLogoProps) => {
  const getColors = () => {
    switch (variant) {
      case 'white':
        return { from: '#ffffff', to: '#ffffff' };
      case 'green':
        return { from: '#87c059', to: '#87c059' };
      case 'blue':
        return { from: '#0984b2', to: '#0984b2' };
      case 'gradient':
      default:
        return { from: '#87c059', to: '#0984b2' };
    }
  };

  const colors = getColors();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id={`takwed-gradient-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={colors.from} />
          <stop offset="100%" stopColor={colors.to} />
        </linearGradient>
      </defs>

      {/* Background Circle */}
      <circle
        cx="50"
        cy="50"
        r="48"
        fill={`url(#takwed-gradient-${variant})`}
        opacity="0.1"
      />

      {/* Main Letter ت */}
      <g fill={`url(#takwed-gradient-${variant})`}>
        {/* Top dots */}
        <circle cx="38" cy="28" r="4" />
        <circle cx="62" cy="28" r="4" />

        {/* Main shape - letter ت */}
        <path
          d="M 30 45 Q 30 38 38 38 L 62 38 Q 70 38 70 45 L 70 60 Q 70 72 50 72 Q 30 72 30 60 Z"
          strokeWidth="0"
        />

        {/* Inner curve detail */}
        <ellipse
          cx="50"
          cy="55"
          rx="12"
          ry="10"
          fill="#ffffff"
          opacity="0.3"
        />
      </g>
    </svg>
  );
};

export default TakwedLogo;
