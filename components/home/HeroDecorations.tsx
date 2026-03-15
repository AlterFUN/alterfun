/**
 * HeroDecorations Component
 *
 * Decorative green stroke images positioned at the bottom-right of the
 * hero section. Renders different image sizes for mobile vs desktop.
 * These are purely visual and contain no interactive elements.
 * Uses loading="lazy" since decorations are NOT the LCP element.
 */
import Image from 'next/image';

export default function HeroDecorations() {
  return (
    <div className="absolute right-0 -bottom-2 md:-bottom-3.5">
      <div className="-mr-0.5">
        {/* Mobile */}
        <Image
          src="/assets/home/mobile_list_green_jumbotron.svg"
          alt=""
          width={300}
          height={400}
          loading="lazy"
          className="object-right md:hidden block"
        />
        {/* Desktop */}
        <Image
          src="/assets/home/mobile_list_green_jumbotron.svg"
          alt=""
          width={500}
          height={400}
          loading="lazy"
          className="object-right hidden md:block"
        />
      </div>
    </div>
  );
}
