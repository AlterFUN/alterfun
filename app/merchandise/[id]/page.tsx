"use client";
import Image from "next/image";
import { Footer, MerchandiseCard } from "@/components";
import { useState } from "react";
import Link from "next/link";

const thumbnails = [
  "/images/example_product.svg",
  "/images/example_product.svg",
  "/images/example_product.svg",
];

const sizes = ["S", "M", "L"];

export default function MerchandiseDetail() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="bg-white font-sans min-h-screen">
      {/* Spacer for fixed navbar */}
      <div className="h-20" />

      {/* Product Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left — Product Image Gallery */}
          <div className="w-full lg:w-1/2">
            {/* Main Image */}
            <div className="relative rounded-2xl overflow-hidden aspect-square flex items-center justify-center">
              {/* Background landscape */}
              <Image
                src="/images/merchandise_hero_bg.jpg"
                alt="Background"
                fill
                className="object-cover"
              />
              {/* Product overlay */}
              <div className="relative z-10 w-[70%] h-[70%]">
                <Image
                  src={thumbnails[selectedImage]}
                  alt="Product"
                  width={400}
                  height={400}
                  className="object-contain w-full h-full drop-shadow-2xl"
                />
              </div>
              {/* 3D icon */}
              <button className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 mt-4">
              {thumbnails.map((thumb, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    selectedImage === i
                      ? "border-[#844DFF] shadow-lg shadow-[#844DFF]/20"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <Image
                    src={thumb}
                    alt={`Thumbnail ${i + 1}`}
                    fill
                    className="object-cover bg-[#1a0a3e]"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right — Product Info */}
          <div className="w-full lg:w-1/2">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="bg-[#FFEBEC] py-1 px-3 rounded-full flex items-center gap-1">
                <Image
                  src="/images/fire.svg"
                  alt="Hot"
                  width={14}
                  height={14}
                />
                <span className="text-[#FB3748] text-xs font-bold">Hot</span>
              </span>
              <span className="bg-[#FFF3EB] py-1 px-3 rounded-full flex items-center gap-1">
                <Image
                  src="/images/dot.svg"
                  alt="Stock"
                  width={14}
                  height={14}
                />
                <span className="text-[#FA7319] text-xs font-bold">
                  12 Left
                </span>
              </span>
              <span className="bg-[#EBF1FF] py-1 px-3 rounded-full flex items-center gap-1">
                <Image
                  src="/images/box.svg"
                  alt="Physical"
                  width={14}
                  height={14}
                />
                <span className="text-[#335CFF] text-xs font-bold">
                  Physical
                </span>
              </span>
            </div>

            {/* Title */}
            <h1 className="font-dela-gothic-one text-2xl sm:text-3xl text-black mb-2">
              Jacket Exclusive
            </h1>

            {/* Price */}
            <div className="flex items-center gap-3 mb-3">
              <span className="font-bold text-xl text-[#019455]">20 COIN</span>
              <span className="text-[#A3A3A3] text-sm line-through">
                25 Coin
              </span>
              <span className="bg-[#FFEBEC] rounded-full py-1 px-2 flex items-center gap-1">
                <Image
                  src="/images/discount.svg"
                  alt="Discount"
                  width={14}
                  height={14}
                />
                <span className="text-[#FB3748] text-xs font-bold">20%</span>
              </span>
            </div>

            {/* Creator */}
            <p className="text-sm text-[#5C5C5C] mb-4">
              By{" "}
              <Link href="/creators/1" className="text-[#844DFF] font-bold hover:underline">
                Ratu Nagato
              </Link>{" "}
              | Chapter Egghead Island
            </p>

            {/* Description */}
            <p className="text-sm text-[#5C5C5C] leading-relaxed mb-6">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry&apos;s standard dummy
              text ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book. It has survived
              not only five centuries, but also the leap into electronic
              typesetting, remaining essentially unchanged. It was popularised in
              the 1960s with the release of L...
            </p>

            {/* Size Selector */}
            <div className="mb-6">
              <div className="flex items-center gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all cursor-pointer ${
                      selectedSize === size
                        ? "bg-[#844DFF] text-white shadow-lg shadow-[#844DFF]/30"
                        : "border-2 border-gray-300 text-[#5C5C5C] hover:border-[#844DFF] hover:text-[#844DFF]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Exchange */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-[#5C5C5C] hover:bg-gray-100 transition-colors cursor-pointer text-lg font-bold"
                >
                  −
                </button>
                <span className="w-10 h-10 flex items-center justify-center text-sm font-bold text-black border-x border-gray-200">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center text-[#5C5C5C] hover:bg-gray-100 transition-colors cursor-pointer text-lg font-bold"
                >
                  +
                </button>
              </div>
              <button className="bg-[#019455] text-white font-bold text-sm px-8 py-3 rounded-full hover:bg-[#017A46] transition-colors cursor-pointer flex-1 max-w-[200px]">
                Exchange
              </button>
            </div>

            {/* Share */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-[#5C5C5C] mb-3">Share Merchandise</p>
              <div className="flex items-center gap-3">
                {/* X / Twitter */}
                <button className="w-10 h-10 rounded-full bg-black flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </button>
                {/* Instagram */}
                <button className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="white"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Green Wave Divider */}
      <div className="w-full overflow-hidden leading-[0]">
        <svg
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-[80px] sm:h-[100px] md:h-[120px]"
        >
          <path
            d="M0,80 C360,120 720,40 1080,80 C1260,100 1380,90 1440,80 L1440,120 L0,120 Z"
            fill="#019455"
          />
        </svg>
      </div>

      {/* Related Merchandise */}
      <section className="bg-white px-4 sm:px-8 md:px-16 lg:px-20 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-dela-gothic-one text-lg sm:text-xl md:text-2xl text-black">
              Related Merchandise
            </h2>
            <Link
              href="/merchandise"
              className="text-[#A3A3A3] text-sm font-bold hover:text-[#844DFF] transition-colors cursor-pointer"
            >
              View All
            </Link>
          </div>

          {/* Merchandise Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <MerchandiseCard id="1" />
            <MerchandiseCard id="2" />
            <MerchandiseCard id="3" />
            <MerchandiseCard id="4" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
