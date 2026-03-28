import { Creator } from '@/types';
import Link from 'next/link';
import {
  FaDiscord,
  FaInstagram,
  FaTwitch,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6';

export default function CreatorFooter({
  creator,
  onNextClick,
}: {
  creator: Creator;
  onNextClick: () => void;
}) {
  const socialIcons = [
    { key: 'twitter', icon: FaXTwitter, label: 'X / Twitter', link: creator.x },
    {
      key: 'instagram',
      icon: FaInstagram,
      label: 'Instagram',
      link: creator.instagram,
    },
    {
      key: 'youtube',
      icon: FaYoutube,
      label: 'YouTube',
      link: creator.youtube,
    },
    { key: 'twitch', icon: FaTwitch, label: 'Twitch', link: creator.twitch },
    {
      key: 'discord',
      icon: FaDiscord,
      label: 'Discord',
      link: creator.discord,
    },
  ];

  return (
    <div className="-mt-8 flex flex-1 flex-col justify-center items-center gap-y-5 py-4 px-4 sm:px-8 md:items-center md:px-12 z-10 bg-black/30">
      <div className="relative max-w-7xl mx-auto flex flex-col gap-y-4">
        <div className="">
          <h1 className="font-dela-gothic-one text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white drop-shadow-lg text-center">
            {creator.name}
          </h1>

          <p className="text-white/80 max-w-md text-center text-xs sm:text-sm md:text-base leading-relaxed  mt-2">
            {creator.bio}
          </p>
        </div>

        <div className="flex items-center justify-center gap-3">
          {socialIcons.map(({ key, icon: Icon, label, link }) => (
            <Link
              href={link ?? '#'}
              key={key}
              title={label}
              className="w-9 h-9 rounded-lg border border-white/30 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors bg-zinc-100"
            >
              <Icon className="text-black text-sm" />
            </Link>
          ))}
        </div>

        <button
          onClick={onNextClick}
          className="text-white text-sm cursor-pointer hover:scale-105 transition-transform duration-300 block mx-auto"
        >
          Selanjutnya
        </button>
      </div>
    </div>
  );
}
