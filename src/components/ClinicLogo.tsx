import React from 'react';

interface ClinicLogoProps {
  variant?: 'light' | 'dark' | 'white';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ClinicLogo: React.FC<ClinicLogoProps> = ({
  variant = 'dark',
  showTagline = true,
  size = 'md',
  className = ''
}) => {
  const isWhite = variant === 'white';
  const primaryText = isWhite ? 'text-white' : 'text-[#171541]';
  const taglineText = isWhite ? 'text-blue-100/80' : 'text-[#073F82]';

  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-13 h-13'
  };

  const titleSizes = {
    sm: 'text-base',
    md: 'text-lg md:text-xl',
    lg: 'text-2xl md:text-3xl'
  };

  const tagSizes = {
    sm: 'text-[9px]',
    md: 'text-[11px]',
    lg: 'text-xs'
  };

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      {/* Brand Icon Badge */}
      <div
        className={`${iconSizes[size]} relative shrink-0 rounded-xl bg-gradient-to-br from-[#073F82] via-[#0B74C9] to-[#159A8A] p-0.5 shadow-md flex items-center justify-center`}
      >
        <div className="w-full h-full bg-[#171541] rounded-[10px] flex items-center justify-center relative overflow-hidden">
          {/* Subtle medical cross and heart background */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0B74C9]/20 to-transparent"></div>
          
          <svg viewBox="0 0 40 40" className="w-4/5 h-4/5 relative z-10" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Medical Cross in white and cyan */}
            <rect x="16" y="7" width="8" height="26" rx="3" fill="#FFFFFF" />
            <rect x="7" y="16" width="26" height="8" rx="3" fill="#FFFFFF" />
            
            {/* Inner Emerald & Red Accent Heartbeat */}
            <path
              d="M11 20H15L17.5 13L21 27L23.5 17L25 20H29"
              stroke="#D52B3A"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Small teal node */}
            <circle cx="20" cy="20" r="1.5" fill="#159A8A" />
          </svg>
        </div>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col justify-center">
        <div className={`font-extrabold tracking-tight leading-none ${titleSizes[size]} ${primaryText}`}>
          <span>DR NOOH</span> <span className="text-[#0B74C9]">CLINIC</span>
        </div>
        {showTagline && (
          <span className={`font-semibold tracking-wide uppercase mt-0.5 ${tagSizes[size]} ${taglineText}`}>
            Complete Family Healthcare
          </span>
        )}
      </div>
    </div>
  );
};
