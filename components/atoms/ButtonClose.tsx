interface ButtonCloseProps {
  onClick?: () => void;
  size?: number;
  className?: string;
}

export function ButtonClose({ onClick, size = 37, className = '' }: ButtonCloseProps) {
  return (
    <button
      onClick={onClick}
      aria-label="Close"
      className={`cursor-pointer hover:scale-105 transition-transform duration-200 ${className}`}
    >
      <svg
        width={size}
        height={Math.round(size * (32 / 37))}
        viewBox="0 0 37 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="2.51245" width="32" height="32" rx="4.8" fill="#A080FF" />
        <rect x="4.81873" y="2.30997" width="27.3804" height="27.3804" fill="#844DFF" />
        <rect x="3.77734" y="1.54803" width="28.9038" height="28.9038" rx="14.4519" stroke="#A080FF" strokeWidth="0.8" />
        <rect x="8.71873" y="6.20997" width="4.3" height="4.3" rx="2.15" transform="rotate(180 8.71873 6.20997)" stroke="#A080FF" strokeWidth="0.8" />
        <rect x="32.6" y="6.33146" width="4.3" height="4.42151" rx="2.15" transform="rotate(180 32.6 6.33146)" stroke="#A080FF" strokeWidth="0.8" />
        <rect x="8.71873" y="30.0906" width="4.3" height="4.3" rx="2.15" transform="rotate(180 8.71873 30.0906)" stroke="#A080FF" strokeWidth="0.8" />
        <rect x="32.4687" y="30.0898" width="4.3" height="4.3" rx="2.15" transform="rotate(180 32.4687 30.0898)" stroke="#A080FF" strokeWidth="0.8" />
        <path d="M3.7207 12.5184C3.98683 12.0456 4.68499 12.0457 4.95117 12.5184L5.00098 12.6268L5.73242 14.6033L7.70898 15.3348C8.32635 15.5634 8.32628 16.4362 7.70898 16.6649L5.73242 17.3963L5.00098 19.3729C4.77235 19.9903 3.89948 19.9904 3.6709 19.3729L2.93848 17.3963L0.962891 16.6649C0.345816 16.4361 0.345747 15.5635 0.962891 15.3348L2.93848 14.6033L3.6709 12.6268L3.7207 12.5184Z" fill="#03EC86" stroke="#A080FF" />
        <path d="M31.4581 12.5793C31.7243 12.1066 32.4224 12.1066 32.6886 12.5793L32.7384 12.6877L33.4698 14.6642L35.4464 15.3957C36.0638 15.6243 36.0637 16.4971 35.4464 16.7258L33.4698 17.4572L32.7384 19.4338C32.5098 20.0512 31.6369 20.0513 31.4083 19.4338L30.6759 17.4572L28.7003 16.7258C28.0832 16.497 28.0832 15.6244 28.7003 15.3957L30.6759 14.6642L31.4083 12.6877L31.4581 12.5793Z" fill="#03EC86" stroke="#A080FF" />
        {/* X icon */}
        <path d="M18.2312 15.1516L21.2012 12.1816L22.0496 13.03L19.0796 16L22.0496 18.97L21.2012 19.8184L18.2312 16.8484L15.2612 19.8184L14.4128 18.97L17.3828 16L14.4128 13.03L15.2612 12.1816L18.2312 15.1516Z" fill="white" />
      </svg>
    </button>
  );
}
