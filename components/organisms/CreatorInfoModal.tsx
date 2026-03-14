"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { shimmerBlur } from '@/utils/image';
import { FaXTwitter, FaInstagram, FaYoutube, FaTwitch, FaDiscord } from 'react-icons/fa6';

const socialIcons = [
  { key: 'twitter', icon: FaXTwitter, label: 'X / Twitter' },
  { key: 'instagram', icon: FaInstagram, label: 'Instagram' },
  { key: 'youtube', icon: FaYoutube, label: 'YouTube' },
  { key: 'twitch', icon: FaTwitch, label: 'Twitch' },
  { key: 'discord', icon: FaDiscord, label: 'Discord' },
];

interface CreatorInfoModalProps {
  open: boolean;
  onClose: () => void;
}

const timeFilters = ["7D", "30D", "Quarterly", "Yearly"];

const statsData = [
  { label: "Total Videos", value: "1.2K" },
  { label: "Total Shorts", value: "1.2K" },
  { label: "Total Livestreams", value: "5 Days" },
  { label: "Total likes", value: "1.2 M" },
  { label: "All content duration", value: "12 Days" },
  { label: "Longest content", value: "13:21:34" },
  { label: "Shortest content", value: "11:34" },
  { label: "Livestream ratio", value: "1:4" },
  { label: "Avg. live duration", value: "3:21:34" },
];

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

export const CreatorInfoModal = ({ open, onClose }: CreatorInfoModalProps) => {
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
                Wanaloka
              </h3>
              <p className="text-muted-light text-sm">@Wanaloka</p>
              <p className="text-muted text-sm mt-2 max-w-[400px]">
                IP berbasis Role-Playing Game pertama di Indonesia. Ada
                petualangan, tarung, teka-teki, dan lucu-lucuan!
              </p>
            </div>
            <Image
              src="/images/example_talent.svg"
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
            {socialIcons.map(({ key, icon: Icon, label }) => (
              <div
                key={key}
                title={label}
                className="w-8 h-8 rounded-full bg-black flex items-center justify-center cursor-pointer hover:bg-gray-800 transition-colors"
              >
                <Icon className="text-white text-sm" />
              </div>
            ))}
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-4 gap-4 mb-6 border-t border-b border-gray-100 py-4">
            {[
              { value: "5,7k", label: "Subscriber" },
              { value: "214k", label: "Views" },
              { value: "374", label: "Contents" },
              { value: "Morning", label: "Active Time" },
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
                tooltipValue="50k"
              />
              <ChartArea
                title="Subscriber Growth"
                tooltipLabel="new subscribers"
                tooltipValue="500"
              />
              <ChartArea
                title="Content Activity"
                tooltipLabel="content"
                tooltipValue="50"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
