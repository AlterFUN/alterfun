import { Character, Creator } from '@/types';
import Image from 'next/image';
import React from 'react';

export default function MainDisplay({
  characterImageUrl,
  selectedCharacter,
  creator,
  isCharacterLeaving,
  isCharacterEntering,
}: {
  characterImageUrl: string;
  selectedCharacter: Character | null;
  creator: Creator;
  isCharacterLeaving: boolean;
  isCharacterEntering: boolean;
}) {
  return (
    <div className="flex justify-center items-center max-w-4xl mx-auto transition-all duration-300 mt-20">
      <Image
        src={characterImageUrl}
        alt={selectedCharacter?.name ?? creator.name}
        width={400}
        height={500}
        className={`w-80 lg:w-120 h-112.5 lg:h-120 object-contain object-center transition-all duration-200 ease-out shrink-0 ${
          isCharacterLeaving ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
        } ${isCharacterEntering ? 'character-enter-right' : ''}`}
        priority
        quality={80}
      />
    </div>
  );
}
