'use client';
import Image from 'next/image';
import { useRef, useState } from 'react';

interface AvatarUploadProps {
  variant?: 'dark' | 'light';
  onFileChange?: (file: File | null) => void;
}

export const AvatarUpload = ({
  variant = 'dark',
  onFileChange,
}: AvatarUploadProps) => {
  const isDark = variant === 'dark';
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [previewUrl, setPreviewUrl] = useState('/images/avatar.svg');

  const handleButtonClick = (e: React.MouseEvent) => {
    e.preventDefault();
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // validate type
    if (!['image/png', 'image/jpeg'].includes(file.type)) {
      alert('Only PNG or JPEG allowed');
      return;
    }

    // create preview
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    // Notify parent
    onFileChange?.(file);
  };

  return (
    <>
      {/* hidden input */}
      <input
        type="file"
        ref={fileInputRef}
        accept="image/png, image/jpeg"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Avatar Upload */}
      <div className="flex flex-col sm:flex-row items-start gap-4">
        <Image
          src={previewUrl}
          className="w-16 h-16  object-cover rounded-full"
          alt="Avatar"
          width={80}
          height={80}
          unoptimized
        />

        <div className="flex flex-col gap-1">
          <p
            className={`font-bold text-sm ${isDark ? 'text-white' : 'text-black'}`}
          >
            Upload Image
          </p>

          <p className={`text-xs ${isDark ? 'text-white/70' : 'text-muted'}`}>
            Min 400x400px, PNG or JPEG
          </p>

          <button
            onClick={handleButtonClick}
            className={`mt-2 cursor-pointer rounded-md px-3 py-1 font-bold text-sm ${
              isDark
                ? 'bg-white text-muted'
                : 'bg-gray-100 text-black border border-gray-300'
            }`}
          >
            Upload
          </button>
        </div>
      </div>
    </>
  );
};
