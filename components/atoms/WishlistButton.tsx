'use client';

interface WishlistButtonProps {
  size?: number;
  className?: string;
  wishlisted?: boolean;
  loading?: boolean;
  disabled?: boolean;
  onToggle?: () => void;
}

/**
 * Wishlist heart button with 3D-style SVG icon.
 * Accepts external state via props so it stays in sync with the
 * actual wishlist API state managed by a parent component.
 */
export function WishlistButton({
  size = 55,
  className = '',
  wishlisted = false,
  loading = false,
  disabled = false,
  onToggle,
}: WishlistButtonProps) {
  return (
    <div
      className={`relative inline-flex group ${disabled ? 'cursor-not-allowed' : ''} ${className}`}
    >
      {/* Tooltip */}
      {disabled && (
        <div className="absolute -top-9 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-black/90 text-white text-[10px] whitespace-nowrap rounded-lg font-bold opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-999">
          You must login first
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-solid border-t-black/90 border-t-4 border-x-transparent border-x-4 border-b-0" />
        </div>
      )}

      <button
        onClick={disabled ? undefined : onToggle}
        disabled={disabled || loading}
        className={`hover:scale-105 transition-all duration-300 ${disabled ? 'opacity-40 pointer-events-none' : 'cursor-pointer'} ${loading ? 'opacity-40 cursor-not-allowed pointer-events-none' : ''}`}
        aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <svg
          width={size}
          height={Math.round(size * 0.873)}
          viewBox="0 0 46 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="3.14062" width="40" height="40" rx="6" fill="#A080FF" />
          {/* Background: white (default) → dark purple (wishlisted) */}
          <rect
            x="5.78906"
            y="3"
            width="35"
            height="34"
            fill={wishlisted ? '#2d0a6e' : 'white'}
            style={{ transition: 'fill 0.2s ease' }}
          />
          <rect
            x="4.71875"
            y="1.93994"
            width="36.8077"
            height="36.81"
            rx="18.4039"
            stroke="#A080FF"
          />
          <rect
            x="10.6641"
            y="7.875"
            width="5.375"
            height="5.375"
            rx="2.6875"
            transform="rotate(180 10.6641 7.875)"
            stroke="#A080FF"
          />
          <rect
            x="41.2891"
            y="8.02686"
            width="5.375"
            height="5.52688"
            rx="2.6875"
            transform="rotate(180 41.2891 8.02686)"
            stroke="#A080FF"
          />
          <rect
            x="10.6641"
            y="37.5"
            width="5.375"
            height="5.375"
            rx="2.6875"
            transform="rotate(180 10.6641 37.5)"
            stroke="#A080FF"
          />
          <rect
            x="41.2891"
            y="37.5"
            width="5.375"
            height="5.375"
            rx="2.6875"
            transform="rotate(180 41.2891 37.5)"
            stroke="#A080FF"
          />
          <path
            d="M4.58789 15.7839C4.85574 15.0601 5.83312 15.0147 6.18945 15.6482L6.25195 15.7839L7.16504 18.2537L9.63574 19.1687C10.4078 19.4544 10.4078 20.5461 9.63574 20.8318L7.16504 21.7449L6.25195 24.2156C5.96627 24.9876 4.87358 24.9876 4.58789 24.2156L3.67383 21.7449L1.2041 20.8318C0.432077 20.5461 0.432135 19.4544 1.2041 19.1687L3.67383 18.2537L4.58789 15.7839Z"
            fill="#03EC86"
            stroke="#A080FF"
            strokeWidth="1.25"
          />
          <path
            d="M39.2598 15.8601C39.5276 15.1362 40.505 15.0909 40.8613 15.7244L40.9238 15.8601L41.8369 18.3298L44.3076 19.2449C45.0797 19.5306 45.0797 20.6223 44.3076 20.908L41.8369 21.821L40.9238 24.2917C40.6381 25.0638 39.5455 25.0638 39.2598 24.2917L38.3457 21.821L35.876 20.908C35.104 20.6223 35.104 19.5306 35.876 19.2449L38.3457 18.3298L39.2598 15.8601Z"
            fill="#03EC86"
            stroke="#A080FF"
            strokeWidth="1.25"
          />
          {/* Heart: purple (default) → white (wishlisted) */}
          <path
            d="M26.1641 13.25C28.4426 13.25 30.2891 15.125 30.2891 17.75C30.2891 23 24.6641 26 22.7891 27.125C20.9141 26 15.2891 23 15.2891 17.75C15.2891 15.125 17.1641 13.25 19.4141 13.25C20.8091 13.25 22.0391 14 22.7891 14.75C23.5391 14 24.7691 13.25 26.1641 13.25ZM23.4896 24.953C24.1503 24.536 24.7466 24.1212 25.3046 23.6772C27.5403 21.8997 28.7891 19.9573 28.7891 17.75C28.7891 15.98 27.6363 14.75 26.1641 14.75C25.3571 14.75 24.4841 15.1775 23.8496 15.8105L22.7891 16.871L21.7286 15.8105C21.0941 15.1775 20.2211 14.75 19.4141 14.75C17.9591 14.75 16.7891 15.992 16.7891 17.75C16.7891 19.958 18.0386 21.8997 20.2728 23.6772C20.8316 24.1212 21.4278 24.536 22.0886 24.9523C22.3128 25.094 22.5348 25.2297 22.7891 25.3812C23.0433 25.2297 23.2653 25.094 23.4896 24.953V24.953Z"
            fill={wishlisted ? 'white' : '#A080FF'}
            style={{ transition: 'fill 0.2s ease' }}
          />
        </svg>
      </button>
    </div>
  );
}
