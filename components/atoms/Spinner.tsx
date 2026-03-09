// components/atoms/Spinner.tsx
"use client";

export const Spinner = () => {
  return (
    <div className="flex justify-center items-center h-full">
      <div className="w-5 h-5 border-3 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
};
