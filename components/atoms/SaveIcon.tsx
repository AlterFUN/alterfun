interface SaveIconProps {
  /** Main brand color — used for border, strokes, and corner circles. Default: #A080FF */
  color?: string;
  /** Accent sparkle color. Default: #03EC86 */
  accentColor?: string;
  /** Bookmark icon color. Default: #A080FF */
  iconColor?: string;
  /** Background fill color. Default: white */
  bgColor?: string;
  /**
   * When true, renders a solid filled bookmark.
   * When false, renders an outlined bookmark.
   */
  saved?: boolean;
  size?: number;
  className?: string;
}

/**
 * Inline SVG version of button_save.svg with fully dynamic colors.
 * Use `saved` to toggle between outlined (unsaved) and filled (saved) bookmark.
 */
export function SaveIcon({
  color = '#A080FF',
  accentColor = '#03EC86',
  iconColor = '#A080FF',
  bgColor = 'white',
  saved = false,
  size = 37,
  className = '',
}: SaveIconProps) {
  return (
    <svg
      width={size}
      height={Math.round((32 / 37) * size)}
      viewBox="0 0 37 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect x="2.51562" width="32" height="32" rx="4.8" fill={color} />
      <rect x="4.63281" y="2.3999" width="28" height="27.2" fill={bgColor} />
      <rect
        x="3.78125"
        y="1.552"
        width="29.4462"
        height="29.448"
        rx="14.7231"
        stroke={color}
        strokeWidth="0.8"
      />
      <rect
        x="8.53281"
        y="6.2999"
        width="4.3"
        height="4.3"
        rx="2.15"
        transform="rotate(180 8.53281 6.2999)"
        stroke={color}
        strokeWidth="0.8"
      />
      <rect
        x="33.0328"
        y="6.42148"
        width="4.3"
        height="4.42151"
        rx="2.15"
        transform="rotate(180 33.0328 6.42148)"
        stroke={color}
        strokeWidth="0.8"
      />
      <rect
        x="8.53281"
        y="30.0001"
        width="4.3"
        height="4.3"
        rx="2.15"
        transform="rotate(180 8.53281 30.0001)"
        stroke={color}
        strokeWidth="0.8"
      />
      <rect
        x="33.0328"
        y="30.0001"
        width="4.3"
        height="4.3"
        rx="2.15"
        transform="rotate(180 33.0328 30.0001)"
        stroke={color}
        strokeWidth="0.8"
      />
      {/* Left sparkle */}
      <path
        d="M3.7207 12.5183C3.98683 12.0456 4.68499 12.0456 4.95117 12.5183L5.00098 12.6267L5.73242 14.6033L7.70898 15.3347C8.32635 15.5633 8.32628 16.4361 7.70898 16.6648L5.73242 17.3962L5.00098 19.3728C4.77235 19.9903 3.89948 19.9903 3.6709 19.3728L2.93848 17.3962L0.962891 16.6648C0.345816 16.436 0.345747 15.5634 0.962891 15.3347L2.93848 14.6033L3.6709 12.6267L3.7207 12.5183Z"
        fill={accentColor}
        stroke={color}
      />
      {/* Right sparkle */}
      <path
        d="M31.4629 12.5793C31.729 12.1066 32.4272 12.1067 32.6934 12.5793L32.7432 12.6877L33.4746 14.6643L35.4512 15.3958C36.0685 15.6244 36.0685 16.4971 35.4512 16.7258L33.4746 17.4573L32.7432 19.4338C32.5145 20.0513 31.6417 20.0513 31.4131 19.4338L30.6807 17.4573L28.7051 16.7258C28.088 16.4971 28.0879 15.6244 28.7051 15.3958L30.6807 14.6643L31.4131 12.6877L31.4629 12.5793Z"
        fill={accentColor}
        stroke={color}
      />

      {saved ? (
        /* Saved — solid filled bookmark (outer shape only, no inner cutout) */
        <path
          d="M14.0375 10H22.4375C22.5966 10 22.7492 10.0632 22.8618 10.1757C22.9743 10.2883 23.0375 10.4409 23.0375 10.6V22.0858C23.0376 22.1394 23.0233 22.1921 22.996 22.2384C22.9688 22.2846 22.9297 22.3227 22.8828 22.3487C22.8359 22.3746 22.7828 22.3875 22.7292 22.3861C22.6756 22.3846 22.6233 22.3687 22.5779 22.3402L18.2375 19.618L13.8971 22.3396C13.8517 22.3681 13.7995 22.3839 13.746 22.3855C13.6924 22.387 13.6394 22.3741 13.5925 22.3482C13.5456 22.3223 13.5064 22.2843 13.4792 22.2381C13.4519 22.192 13.4375 22.1394 13.4375 22.0858V10.6C13.4375 10.4409 13.5007 10.2883 13.6132 10.1757C13.7258 10.0632 13.8784 10 14.0375 10Z"
          fill={iconColor}
        />
      ) : (
        /* Unsaved — outlined bookmark (outer shape + inner cutout creates hollow) */
        <path
          d="M14.0375 10H22.4375C22.5966 10 22.7492 10.0632 22.8618 10.1757C22.9743 10.2883 23.0375 10.4409 23.0375 10.6V22.0858C23.0376 22.1394 23.0233 22.1921 22.996 22.2384C22.9688 22.2846 22.9297 22.3227 22.8828 22.3487C22.8359 22.3746 22.7828 22.3875 22.7292 22.3861C22.6756 22.3846 22.6233 22.3687 22.5779 22.3402L18.2375 19.618L13.8971 22.3396C13.8517 22.3681 13.7995 22.3839 13.746 22.3855C13.6924 22.387 13.6394 22.3741 13.5925 22.3482C13.5456 22.3223 13.5064 22.2843 13.4792 22.2381C13.4519 22.192 13.4375 22.1394 13.4375 22.0858V10.6C13.4375 10.4409 13.5007 10.2883 13.6132 10.1757C13.7258 10.0632 13.8784 10 14.0375 10ZM21.8375 11.2H14.6375V20.4592L18.2375 18.2026L21.8375 20.4592V11.2Z"
          fill={iconColor}
        />
      )}
    </svg>
  );
}
