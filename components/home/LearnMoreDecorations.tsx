/**
 * LearnMoreDecorations Component
 *
 * Decorative overlay images at the top of the LearnMore section.
 * Includes a white wave stroke and a green accent stroke.
 * Purely visual, no interaction.
 * Uses loading="lazy" since these are far below the fold.
 */
import Image from 'next/image';

export default function LearnMoreDecorations() {
  return (
    <div className="absolute -top-0.5 z-20 left-0 w-full trasition-all duration-300">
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
          src="/assets/home/dekstop_stroke_green_creator.svg"
          alt=""
          width={3000}
          height={200}
          loading="lazy"
          sizes="100vw"
          className="absolute rotate-1 bottom-0 trasition-all duration-300 right-0"
        />
      </div>
    </div>
  );
}
