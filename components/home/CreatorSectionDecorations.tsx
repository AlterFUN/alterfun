/**
 * CreatorSectionDecorations Component
 *
 * Decorative overlay images wrapping the EmpowerCreators + Talents sections.
 * Includes a green stroke on the left side and a white wave stroke at the
 * bottom with a rotated green element. Purely visual, no interaction.
 * All images use loading="lazy" since they are decorative, not LCP elements.
 */
import Image from 'next/image';

export default function CreatorSectionDecorations() {
  return (
    <>
      {/* Left-side green stroke */}
      <div className="absolute z-20 left-0 top-[45.7%] sm:top-[43.8%] md:top-[32%] md:-bottom-3.5 transition-all duration-300">
        <Image
          src="/assets/home/mobile_green_stroke.svg"
          alt=""
          width={300}
          height={400}
          loading="lazy"
          className="object-right md:hidden block"
        />
        <Image
          src="/assets/home/mobile_green_stroke.svg"
          alt=""
          width={500}
          height={400}
          loading="lazy"
          className="object-right hidden md:block"
        />
      </div>

      {/* Bottom white wave stroke with green list element */}
      <div className="absolute -bottom-0.5 rotate-180 z-20 left-0 w-full trasition-all duration-300">
        <Image
          src="/assets/home/dekstop_stroke_white_creator.svg"
          alt=""
          width={4000}
          height={500}
          loading="lazy"
          sizes="100vw"
          className="object-center"
        />
        <div className="relative bg-blue-500 w-full right-2">
          <Image
            src="/assets/home/mobile_list_green_jumbotron.svg"
            alt=""
            width={300}
            height={400}
            loading="lazy"
            className="object-right rotate-179 md:w-xl absolute bottom-0.75 sm:bottom-0.75 md:bottom-1.25 trasition-all duration-300"
          />
        </div>
      </div>
    </>
  );
}
