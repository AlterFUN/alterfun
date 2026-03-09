import Image from "next/image";

export function ArrowIcon() {
  return (
    <Image
      src="/images/arrow_right.svg"
      className="hidden sm:block"
      alt="Arrow"
      width={16}
      height={16}
    />
  );
}
