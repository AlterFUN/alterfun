interface LoginButtonProps {
  onClick?: () => void;
  className?: string;
  label?: string;
  width?: number | string;
  height?: number;
}

export const LoginButtonWhite = ({
  onClick,
  className = '',
  label = 'Login',
  width = 200,
  height = 40,
}: LoginButtonProps) => {
  // Scale cap width proportionally to height (original cap is 36 wide at 40 tall)
  const capWidth = (36 / 40) * height;
  // Scale the inner inset proportionally (original: 4px inset at 40px height = 10%)
  const insetPercent = 10;

  return (
    <button
      onClick={onClick}
      className={`relative inline-flex items-center justify-center cursor-pointer ${className}`}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: `${height}px`,
      }}
    >
      {/* Left decorative cap — fixed proportions, no stretching */}
      <svg
        viewBox="0 0 36 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 block relative z-[1]"
        style={{ width: `${capWidth}px`, height: `${height}px`, marginRight: '-1px' }}
      >
        <path
          d="M16.4311 4.9082V35.0916C16.4311 35.0916 14.8419 27.4198 11.1465 24.4063C9.51343 23.0746 6.75588 21.9794 4.39221 21.2139C3.37182 20.8835 3.37182 19.1161 4.39221 18.7857C6.75588 18.0202 9.51343 16.925 11.1465 15.5934C14.8419 12.5799 16.4311 4.9082 16.4311 4.9082Z"
          fill="#A080FF"
        />
        <path
          d="M15.75 5C15.75 2.23858 17.9918 0 20.7533 0H36V40H20.75C17.9886 40 15.75 37.7614 15.75 35V5Z"
          fill="#A080FF"
        />
        <path
          d="M20 20V24L20 35C20 35.5523 20.4477 36 21 36H36V4H24.5016H21C20.4477 4 20 4.44772 20 5V16V20Z"
          fill="#fff"
        />
        <path
          d="M36 36H35.95C27.1134 36 19.95 28.8366 19.95 20C19.95 11.1634 27.1134 4 35.95 4H36"
          stroke="#A080FF"
        />
        <rect x="19.45" y="3.5" width="6.24321" height="5.99353" rx="2.99677" stroke="#A080FF" />
        <rect x="19.45" y="30.5" width="6.24321" height="5.99353" rx="2.99677" stroke="#A080FF" />
        <path
          d="M20.3249 23.74C20.194 23.8448 20 23.7516 20 23.5839V16.4161C20 16.2484 20.194 16.1552 20.3249 16.26L24.0239 19.2191C24.5243 19.6195 24.5243 20.3805 24.0239 20.7809L20.3249 23.74Z"
          fill="#A080FF"
        />
        <path
          d="M15.0146 14.2766C15.1414 13.9504 15.6258 13.9504 15.7525 14.2766L17.2132 18.0362C17.2531 18.1387 17.338 18.2196 17.4457 18.2575L21.3931 19.6487C21.7356 19.7694 21.7356 20.2308 21.3931 20.3515L17.4457 21.7427C17.338 21.7806 17.2531 21.8615 17.2132 21.964L15.7525 25.7236C15.6258 26.0498 15.1414 26.0498 15.0146 25.7236L13.5539 21.964C13.5141 21.8615 13.4292 21.7806 13.3215 21.7427L9.37407 20.3515C9.03156 20.2308 9.03156 19.7694 9.37407 19.6487L13.3215 18.2575C13.4292 18.2196 13.5141 18.1387 13.5539 18.0362L15.0146 14.2766Z"
          fill="#03EC86"
        />
      </svg>

      {/* Middle stretchable section — uses CSS instead of SVG so it stretches cleanly */}
      <div className="flex-1 h-full relative" style={{ minWidth: 0 }}>
        {/* Purple background fills full height */}
        <div className="absolute inset-0 bg-[#A080FF]" />
        {/* White inner area with proportional inset */}
        <div
          className="absolute left-0 right-0 bg-white"
          style={{
            top: `${insetPercent}%`,
            bottom: `${insetPercent}%`,
          }}
        />
        {/* Top stroke line */}
        <div
          className="absolute left-0 right-0 bg-[#A080FF]"
          style={{ top: `${insetPercent}%`, height: '1px', transform: 'translateY(-0.5px)' }}
        />
        {/* Bottom stroke line */}
        <div
          className="absolute left-0 right-0 bg-[#A080FF]"
          style={{ bottom: `${insetPercent}%`, height: '1px', transform: 'translateY(0.5px)' }}
        />
      </div>

      {/* Right decorative cap — uses viewBox crop on original coordinates */}
      <svg
        viewBox="291 0 36 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 block relative z-[1]"
        style={{ width: `${capWidth}px`, height: `${height}px`, marginLeft: '-1px' }}
      >
        <path
          d="M312.48 35.1833V4.99999C312.48 4.99999 313.932 12.6718 317.31 15.6853C318.809 17.0226 321.344 18.1214 323.51 18.8873C324.501 19.2377 324.501 20.9458 323.51 21.2962C321.344 22.0621 318.809 23.1609 317.31 24.4982C313.933 27.5117 312.48 35.1833 312.48 35.1833Z"
          fill="#A080FF"
        />
        <path
          d="M312.478 35C312.478 37.7614 310.236 40 307.475 40H291V0H307.478C310.24 0 312.478 2.23858 312.478 5V35Z"
          fill="#A080FF"
        />
        <path
          d="M308.645 20V16L308.645 5C308.645 4.44771 308.198 4 307.645 4H291V36H304.11H307.645C308.198 36 308.645 35.5523 308.645 35V24V20Z"
          fill="#fff"
        />
        <path
          d="M291 36H292.645C301.482 36 308.645 28.8366 308.645 20C308.645 11.1634 301.482 4 292.645 4H291"
          stroke="#A080FF"
        />
        <rect x="303.343" y="3.5" width="5.79192" height="5.99353" rx="2.89596" stroke="#A080FF" />
        <rect x="303.343" y="30.5" width="5.79192" height="5.99353" rx="2.89596" stroke="#A080FF" />
        <path
          d="M308.175 23.74C308.306 23.8448 308.5 23.7516 308.5 23.5839V16.4161C308.5 16.2484 308.306 16.1552 308.175 16.26L304.476 19.2191C303.976 19.6195 303.976 20.3805 304.476 20.7809L308.175 23.74Z"
          fill="#A080FF"
        />
        <path
          d="M313.158 25.7234C313.043 26.0496 312.6 26.0496 312.484 25.7234L311.149 21.9638C311.113 21.8613 311.035 21.7804 310.937 21.7425L307.329 20.3513C307.016 20.2306 307.016 19.7692 307.329 19.6485L310.937 18.2573C311.035 18.2194 311.113 18.1385 311.149 18.036L312.484 14.2764C312.6 13.9502 313.043 13.9502 313.158 14.2764L314.493 18.036C314.53 18.1385 314.607 18.2194 314.706 18.2573L318.314 19.6485C318.627 19.7692 318.627 20.2306 318.314 20.3513L314.706 21.7425C314.607 21.7804 314.53 21.8613 314.493 21.9638L313.158 25.7234Z"
          fill="#03EC86"
        />
      </svg>

      {/* Label overlaid on top */}
      <span className="absolute inset-0 flex items-center justify-center text-[#A080FF] font-bold text-sm pointer-events-none">
        {label}
      </span>
    </button>
  );
};
