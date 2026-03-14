import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';

interface CardFrameProps {
  width?: number;
  height?: number;
  className?: string;
}

export function CardFrame({
  width = 300,
  height = 400,
  className = '',
}: CardFrameProps) {
  return (
    <Image
      src="/images/figure.svg"
      alt="Card frame"
      width={width}
      height={height}
      loading="lazy"
      quality={80}
      placeholder="blur"
      blurDataURL={shimmerBlur}
      className={`absolute inset-0 z-20 w-full h-full pointer-events-none ${className}`}
    />
  );
}
