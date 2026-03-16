interface ElementFrameProps {
  width?: number | string;
  height?: number | string;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /**
   * Which SVG frame to render:
   * - "auto"    → mobile frame on <sm, desktop frame on sm+ (default)
   * - "mobile"  → always use the portrait frame (463×668)
   * - "desktop" → always use the landscape frame (968×667)
   */
  variant?: 'auto' | 'mobile' | 'desktop';
  /**
   * When true, renders an extra border-only SVG overlay on top of children
   * so the frame border is always visible above card images/content.
   */
  withOverlay?: boolean;
}

/**
 * Decorative frame with purple rounded border and corner circle decorations.
 * Wraps children with the frame as a background layer.
 */
export function ElementFrame({
  width,
  height,
  children,
  className = '',
  style,
  variant = 'auto',
  withOverlay = false,
}: ElementFrameProps) {
  const sizeStyle: React.CSSProperties = {
    ...(width !== undefined ? { width } : {}),
    ...(height !== undefined ? { height } : {}),
    ...style,
  };

  const showMobile = variant === 'mobile' || variant === 'auto';
  const showDesktop = variant === 'desktop' || variant === 'auto';

  return (
    <div
      className={`relative overflow-hidden bg-transparent ${className}`}
      style={Object.keys(sizeStyle).length ? sizeStyle : undefined}
    >
      {/* Mobile frame — portrait 463×668 */}
      {showMobile && (
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 463 668"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className={`absolute inset-0 w-full h-full ${variant === 'auto' ? 'sm:hidden' : ''}`}
        >
          <rect x="6.5" y="7" width="450" height="654" rx="10" fill="#FAFAFA" />
          <rect
            x="4.5"
            y="4.5"
            width="454"
            height="659"
            rx="59.5"
            stroke="#A080FF"
            strokeWidth="5"
          />
          <rect
            x="3.5"
            y="3.5"
            width="456"
            height="661"
            rx="12.5"
            stroke="#A080FF"
            strokeWidth="7"
          />
          <rect
            x="455.969"
            y="24.3574"
            width="17"
            height="17"
            rx="8.5"
            transform="rotate(180 455.969 24.3574)"
            stroke="#A080FF"
            strokeWidth="4.92032"
          />
          <rect
            x="24.0234"
            y="661"
            width="17"
            height="17"
            rx="8.5"
            transform="rotate(180 24.0234 661)"
            stroke="#A080FF"
            strokeWidth="4.92032"
          />
          <rect
            x="24.0312"
            y="24.3574"
            width="17"
            height="17"
            rx="8.5"
            transform="rotate(180 24.0312 24.3574)"
            stroke="#A080FF"
            strokeWidth="4.92032"
          />
          <rect
            x="455.969"
            y="661"
            width="17"
            height="17"
            rx="8.5"
            transform="rotate(180 455.969 661)"
            stroke="#A080FF"
            strokeWidth="4.92032"
          />
        </svg>
      )}

      {/* Desktop frame — landscape 968×667 */}
      {showDesktop && (
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 968 667"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className={`absolute inset-0 w-full h-full ${variant === 'auto' ? 'hidden sm:block' : ''}`}
        >
          <rect x="7" y="7" width="954" height="653" rx="10" fill="#FAFAFA" />
          <rect
            x="4.5"
            y="4.5"
            width="959"
            height="658"
            rx="59.5"
            stroke="#A080FF"
            strokeWidth="5"
          />
          <rect
            x="3.5"
            y="3.5"
            width="961"
            height="660"
            rx="12.5"
            stroke="#A080FF"
            strokeWidth="7"
          />
          <rect
            x="960.969"
            y="24.3574"
            width="17"
            height="17"
            rx="8.5"
            transform="rotate(180 960.969 24.3574)"
            stroke="#A080FF"
            strokeWidth="4.92032"
          />
          <rect
            x="24.0234"
            y="660"
            width="17"
            height="17"
            rx="8.5"
            transform="rotate(180 24.0234 660)"
            stroke="#A080FF"
            strokeWidth="4.92032"
          />
          <rect
            x="24.0312"
            y="24.3574"
            width="17"
            height="17"
            rx="8.5"
            transform="rotate(180 24.0312 24.3574)"
            stroke="#A080FF"
            strokeWidth="4.92032"
          />
          <rect
            x="960.969"
            y="660"
            width="17"
            height="17"
            rx="8.5"
            transform="rotate(180 960.969 660)"
            stroke="#A080FF"
            strokeWidth="4.92032"
          />
        </svg>
      )}

      {/* Content layer */}
      {children !== undefined && (
        <div className="relative z-10 flex flex-col flex-1 min-h-0 w-full h-full">
          {children}
        </div>
      )}

      {/* Overlay: border-only SVG rendered above content so it's always visible */}
      {withOverlay && showMobile && (
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 463 668"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className={`absolute inset-0 w-full h-full z-20 pointer-events-none ${variant === 'auto' ? 'sm:hidden' : ''}`}
        >
          <rect
            x="4.5"
            y="4.5"
            width="454"
            height="659"
            rx="59.5"
            stroke="#A080FF"
            strokeWidth="5"
          />
          <rect
            x="3.5"
            y="3.5"
            width="456"
            height="661"
            rx="12.5"
            stroke="#A080FF"
            strokeWidth="7"
          />
          <rect
            x="455.969"
            y="24.3574"
            width="17"
            height="17"
            rx="8.5"
            transform="rotate(180 455.969 24.3574)"
            stroke="#A080FF"
            strokeWidth="4.92032"
          />
          <rect
            x="24.0234"
            y="661"
            width="17"
            height="17"
            rx="8.5"
            transform="rotate(180 24.0234 661)"
            stroke="#A080FF"
            strokeWidth="4.92032"
          />
          <rect
            x="24.0312"
            y="24.3574"
            width="17"
            height="17"
            rx="8.5"
            transform="rotate(180 24.0312 24.3574)"
            stroke="#A080FF"
            strokeWidth="4.92032"
          />
          <rect
            x="455.969"
            y="661"
            width="17"
            height="17"
            rx="8.5"
            transform="rotate(180 455.969 661)"
            stroke="#A080FF"
            strokeWidth="4.92032"
          />
        </svg>
      )}
      {withOverlay && showDesktop && (
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 968 667"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className={`absolute inset-0 w-full h-full z-20 pointer-events-none ${variant === 'auto' ? 'hidden sm:block' : ''}`}
        >
          <rect
            x="4.5"
            y="4.5"
            width="959"
            height="658"
            rx="59.5"
            stroke="#A080FF"
            strokeWidth="5"
          />
          <rect
            x="3.5"
            y="3.5"
            width="961"
            height="660"
            rx="12.5"
            stroke="#A080FF"
            strokeWidth="7"
          />
          <rect
            x="960.969"
            y="24.3574"
            width="17"
            height="17"
            rx="8.5"
            transform="rotate(180 960.969 24.3574)"
            stroke="#A080FF"
            strokeWidth="4.92032"
          />
          <rect
            x="24.0234"
            y="660"
            width="17"
            height="17"
            rx="8.5"
            transform="rotate(180 24.0234 660)"
            stroke="#A080FF"
            strokeWidth="4.92032"
          />
          <rect
            x="24.0312"
            y="24.3574"
            width="17"
            height="17"
            rx="8.5"
            transform="rotate(180 24.0312 24.3574)"
            stroke="#A080FF"
            strokeWidth="4.92032"
          />
          <rect
            x="960.969"
            y="660"
            width="17"
            height="17"
            rx="8.5"
            transform="rotate(180 960.969 660)"
            stroke="#A080FF"
            strokeWidth="4.92032"
          />
        </svg>
      )}
    </div>
  );
}
