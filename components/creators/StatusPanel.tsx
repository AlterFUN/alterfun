import { Creator } from '@/types';
import React from 'react';

export default function StatusPanel({ creator }: { creator: Creator }) {
  return (
    <div className="absolute top-1/3 lg:top-32 right-4 md:right-8 z-20 flex flex-col bg-white/20 backdrop-blur-sm rounded-xl py-2 gap-y-2">
      {[
        { value: creator.subscribers || 'N/A', label: 'Subscriber' },
        { value: creator.views || 'N/A', label: 'Views' },
        { value: creator.contents || 'N/A', label: 'Contents' },
        { value: creator.active_time || 'N/A', label: 'Active Time' },
      ].map((stat) => (
        <div
          key={stat.label}
          className="rounded-lg py-1.5 md:px-4 md:py-2 text-center min-w-16 md:min-w-25"
        >
          <p className="font-bold text-white text-xs md:text-sm">
            {stat.value}
          </p>
          <p className="text-white/70 text-[9px] md:text-[10px]">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
