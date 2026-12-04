import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showTagline = false,
}) => {
  const markSize =
    size === 'sm' ? 'h-5 w-5' : size === 'lg' ? 'h-7 w-7' : 'h-6 w-6';
  const textSize =
    size === 'sm' ? 'text-[14px]' : size === 'lg' ? 'text-[19px]' : 'text-[16px]';

  const primaryText = variant === 'light' ? 'text-[#F7F5F0]' : 'text-[#26251F]';
  const secondaryText =
    variant === 'light' ? 'text-[#C8B9A6]' : 'text-[#765442]';
  const strokeMain = variant === 'light' ? '#F7F5F0' : '#26251F';
  const strokeAccent = variant === 'light' ? '#C8B9A6' : '#765442';
  const taglineColor =
    variant === 'light' ? 'text-[#F7F5F0]/70' : 'text-[#6B675C]';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Simple geometric stamp mark inspired by traditional copper batik cap (ceplok) */}
      <svg
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${markSize} shrink-0`}
        aria-hidden="true"
      >
        <rect
          x="1.5"
          y="1.5"
          width="25"
          height="25"
          rx="1.5"
          stroke={strokeMain}
          strokeWidth="1.4"
        />
        <rect
          x="5.5"
          y="5.5"
          width="17"
          height="17"
          stroke={strokeMain}
          strokeWidth="0.9"
          strokeOpacity="0.4"
        />
        {/* Traditional 4-fold ceplok diamond & cross */}
        <path
          d="M14 5.5L22.5 14L14 22.5L5.5 14L14 5.5Z"
          stroke={strokeAccent}
          strokeWidth="1.25"
        />
        <circle cx="14" cy="14" r="2.2" fill={strokeMain} />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`${textSize} font-semibold tracking-[0.04em] ${primaryText}`}
        >
          BATIK<span className={`font-medium ${secondaryText}`}>TRACE</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[11px] font-normal tracking-normal ${taglineColor}`}
          >
            Digital Product Passport
          </span>
        )}
      </div>
    </div>
  );
};
