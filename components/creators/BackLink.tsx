import Link from 'next/link';
import React from 'react';
import { FaArrowLeftLong } from 'react-icons/fa6';

export default function BackLink() {
  return (
    <Link
      href="/creators"
      className="relative flex gap-x-2 items-center ml-4 hover:skew-2 transition-all duration-300 md:hidden"
    >
      <FaArrowLeftLong className="h-5 w-5 text-white" />
      <p className="text-white text-sm font-medium">Back to Creators list</p>
    </Link>
  );
}
