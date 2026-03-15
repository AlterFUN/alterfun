/**
 * Decorative SVG wave divider used between page sections.
 * Renders a curved wave shape with a configurable fill color.
 */

interface WaveDividerProps {
  fillColor?: string;
}

export function WaveDivider({ fillColor = '#019455' }: WaveDividerProps) {
  return (
    <div className="w-full overflow-hidden leading-0">
      <svg
        viewBox="0 0 1440 120"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full h-20 sm:h-25 md:h-30"
      >
        <path
          d="M0,80 C360,120 720,40 1080,80 C1260,100 1380,90 1440,80 L1440,120 L0,120 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
}
