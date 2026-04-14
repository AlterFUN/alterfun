"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { shimmerBlur } from '@/utils/image';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { Creator } from '@/types/strapi';
import { FaXTwitter, FaInstagram, FaYoutube, FaTwitch, FaDiscord } from 'react-icons/fa6';

interface CreatorInfoModalProps {
  open: boolean;
  onClose: () => void;
  creator: Creator;
}

const timeFilters = ["7D", "30D", "Quarterly", "Yearly"];

const ChartArea = ({
  title,
  tooltipLabel,
  tooltipValue,
}: {
  title: string;
  tooltipLabel: string;
  tooltipValue: string;
}) => {
  const [activeFilter, setActiveFilter] = useState("Yearly");

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-black text-base">{title}</h3>
        <div className="flex items-center gap-1">
          {timeFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1 rounded text-xs font-bold cursor-pointer transition-all ${
                activeFilter === filter
                  ? "bg-white border border-brand text-brand"
                  : "text-muted-light hover:text-black"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Chart placeholder */}
      <div className="relative h-[200px] bg-gradient-to-b from-transparent to-brand/5 rounded-lg border border-gray-100">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between py-2 text-[11px] text-muted-light">
          <span>75</span>
          <span>50</span>
          <span>25</span>
          <span>10</span>
          <span>0</span>
        </div>

        {/* Chart area */}
        <div className="ml-8 h-full relative">
          {/* Grid lines */}
          <div className="absolute inset-0 flex flex-col justify-between py-2">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="border-b border-dashed border-gray-200 w-full"
              />
            ))}
          </div>

          {/* Gradient fill */}
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id={`grad-${title.replace(/\s/g, "")}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#844DFF" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#844DFF" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <path
              d="M0,160 L40,140 L80,130 L120,110 L160,120 L200,100 L240,70 L280,60 L320,50 L360,55 L400,50 L400,200 L0,200 Z"
              fill={`url(#grad-${title.replace(/\s/g, "")})`}
              className="w-full"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M0,160 L40,140 L80,130 L120,110 L160,120 L200,100 L240,70 L280,60 L320,50 L360,55 L400,50"
              fill="none"
              stroke="#844DFF"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Tooltip */}
          <div className="absolute right-[30%] top-[20%]">
            <div className="border-l-2 border-dashed border-brand h-[100px] relative">
              <div className="absolute -top-8 left-2 bg-brand text-white text-xs px-3 py-1 rounded-full font-bold whitespace-nowrap">
                {tooltipValue} {tooltipLabel}
              </div>
            </div>
          </div>

          {/* X-axis labels */}
          <div className="absolute bottom-0 left-0 right-0 flex justify-between px-2 pb-1 text-[11px] text-muted-light">
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
            <span>Jul</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const CreatorInfoModal = ({ open, onClose, creator }: CreatorInfoModalProps) => {
  const displayUsername = creator.username || creator.name;
  const avatarUrl = creator.avatar
    ? getStrapiMediaUrl(creator.avatar)
    : '/images/example_talent.svg';

  const socialIcons = [
    { key: 'twitter', icon: FaXTwitter, label: 'X / Twitter', link: creator.x },
    { key: 'instagram', icon: FaInstagram, label: 'Instagram', link: creator.instagram },
    { key: 'youtube', icon: FaYoutube, label: 'YouTube', link: creator.youtube },
    { key: 'twitch', icon: FaTwitch, label: 'Twitch', link: creator.twitch },
    { key: 'discord', icon: FaDiscord, label: 'Discord', link: creator.discord },
  ];

  const statsData = [
    { label: 'Name', value: creator.name || 'N/A' },
    { label: 'Username', value: displayUsername ? `@${displayUsername}` : 'N/A' },
    { label: 'Category', value: creator.category?.name || 'N/A' },
    { label: 'Active Since', value: creator.active_since || 'N/A' },
    { label: 'Instagram', value: creator.instagram || 'N/A' },
    { label: 'X / Twitter', value: creator.x || 'N/A' },
    { label: 'YouTube', value: creator.youtube || 'N/A' },
    { label: 'Twitch', value: creator.twitch || 'N/A' },
    { label: 'Discord', value: creator.discord || 'N/A' },
  ];

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl w-full max-w-[700px] max-h-[90vh] overflow-y-auto z-10 shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white z-20 border-b border-gray-100 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div />
          <h2 className="font-bold text-black text-lg">Creator Information</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-brand flex items-center justify-center cursor-pointer hover:bg-brand-hover transition-colors"
          >
            <span className="text-white text-sm font-bold">✕</span>
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6">
          {/* Creator Info */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-dela-gothic-one text-xl text-black">
                {creator.name}
              </h3>
              <p className="text-muted-light text-sm">@{displayUsername}</p>
              <p className="text-muted text-sm mt-2 max-w-[400px]">
                {creator.bio || 'No creator description available.'}
              </p>
            </div>
            <Image
              src={avatarUrl}
              alt="Creator"
              width={64}
              height={64}
              className="rounded-full"
              loading="lazy"
              quality={80}
              placeholder="blur"
              blurDataURL={shimmerBlur}
            />
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3 mb-6">
            {socialIcons.map(({ key, icon: Icon, label, link }) => (
              <a
                key={key}
                title={label}
                href={link || undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!link}
                className={`w-8 h-8 rounded-full bg-black flex items-center justify-center transition-colors ${
                  link
                    ? 'cursor-pointer hover:bg-gray-800'
                    : 'opacity-40 cursor-not-allowed pointer-events-none'
                }`}
              >
                <Icon className="text-white text-sm" />
              </a>
            ))}
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-4 gap-4 mb-6 border-t border-b border-gray-100 py-4">
            {[
              { value: creator.subscribers || 'N/A', label: 'Subscriber' },
              { value: creator.views || 'N/A', label: 'Views' },
              { value: creator.contents || 'N/A', label: 'Contents' },
              { value: creator.active_time || 'N/A', label: 'Active Time' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-bold text-black text-lg">{stat.value}</p>
                <p className="text-muted-light text-xs">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Content area: stats sidebar + charts */}
          <div className="flex gap-6">
            {/* Stats Sidebar */}
            <div className="w-[180px] flex-shrink-0 hidden sm:block">
              <div className="flex flex-col gap-3">
                {statsData.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-muted">{stat.label}</span>
                    <span className="font-bold text-black">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Charts */}
            <div className="flex-1 min-w-0">
              <ChartArea
                title="Views Growth"
                tooltipLabel="views"
                tooltipValue={creator.views || 'N/A'}
              />
              <ChartArea
                title="Subscriber Growth"
                tooltipLabel="new subscribers"
                tooltipValue={creator.subscribers || 'N/A'}
              />
              <ChartArea
                title="Content Activity"
                tooltipLabel="content"
                tooltipValue={creator.contents || 'N/A'}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
