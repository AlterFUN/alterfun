'use client';
import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
}

export function CheckoutModal({ open, onClose }: CheckoutModalProps) {
  const router = useRouter();
  const [sufficientBalance] = useState(true); // Toggle to false to see insufficient state
  const [provinsi, setProvinsi] = useState('');
  const [kota, setKota] = useState('');
  const [kodePos, setKodePos] = useState('');
  const [alamatLengkap, setAlamatLengkap] = useState('');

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
    <div className="fixed inset-0 z-[999999] flex items-end sm:items-center justify-center px-2 sm:px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal — constrained height, flex column layout */}
      <div className="relative z-10 w-full max-w-sm max-h-[90vh] sm:max-h-[85vh] bg-white rounded-3xl animate-zoom-in shadow-2xl mb-0 sm:mb-0 flex flex-col overflow-hidden">
        {/* Decorative purple border corners */}
        <div className="absolute inset-0 rounded-3xl pointer-events-none z-20">
          {/* Top-left corner */}
          <svg
            className="absolute top-0 left-0 w-12 h-12"
            viewBox="0 0 48 48"
            fill="none"
          >
            <path
              d="M2 24 L2 8 Q2 2 8 2 L24 2"
              stroke="#844DFF"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="2" cy="24" r="3" fill="#00E68A" />
          </svg>
          {/* Top-right corner */}
          <svg
            className="absolute top-0 right-0 w-12 h-12"
            viewBox="0 0 48 48"
            fill="none"
          >
            <path
              d="M46 24 L46 8 Q46 2 40 2 L24 2"
              stroke="#844DFF"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="46" cy="24" r="3" fill="#00E68A" />
          </svg>
          {/* Bottom-left corner */}
          <svg
            className="absolute bottom-0 left-0 w-12 h-12"
            viewBox="0 0 48 48"
            fill="none"
          >
            <path
              d="M2 24 L2 40 Q2 46 8 46 L24 46"
              stroke="#844DFF"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="2" cy="24" r="3" fill="#00E68A" />
          </svg>
          {/* Bottom-right corner */}
          <svg
            className="absolute bottom-0 right-0 w-12 h-12"
            viewBox="0 0 48 48"
            fill="none"
          >
            <path
              d="M46 24 L46 40 Q46 46 40 46 L24 46"
              stroke="#844DFF"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="46" cy="24" r="3" fill="#00E68A" />
          </svg>
        </div>

        {/* ── Fixed Header ── */}
        <div className="flex-shrink-0">
          <div className="relative flex items-center justify-center px-6 pt-6 pb-4">
            <h2 className="font-bold text-lg text-black">Checkout</h2>
            <button
              onClick={onClose}
              className="absolute right-4 w-8 h-8 bg-brand rounded-lg flex items-center justify-center cursor-pointer hover:bg-brand-hover transition-colors"
            >
              <X size={16} className="text-white" />
            </button>
          </div>
          <div className="h-px bg-gray-200 mx-6" />
        </div>

        {/* ── Scrollable Content ── */}
        <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
          {/* Item */}
          <div className="px-6 py-4">
            <p className="text-sm font-bold text-black mb-3">Item</p>
            <div className="flex gap-3 items-start">
              {/* Product image */}
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-brand-darker flex-shrink-0 flex items-center justify-center">
                <Image
                  src="/images/example_product.svg"
                  alt="Product"
                  width={56}
                  height={56}
                  className="object-contain"
                  loading="lazy"
                  quality={80}
                  placeholder="blur"
                  blurDataURL={shimmerBlur}
                />
              </div>

              {/* Product info */}
              <div className="flex-1 min-w-0">
                <p className="text-muted text-[10px] mb-1 truncate">
                  From: Ryuu Nagato | Chapter: Egghead...
                </p>
                <div className="flex items-center gap-1 mb-1">
                  <p className="text-black font-bold text-sm">
                    Merchandise Name
                  </p>
                  <span className="text-muted-light text-xs">x1</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-black font-bold text-sm">20 COIN</span>
                  <span className="text-muted-light text-xs line-through">
                    26 Coin
                  </span>
                  <span className="bg-danger-bg rounded-full py-0.5 px-2 flex items-center gap-0.5">
                    <Image
                      src="/images/discount.svg"
                      alt="Discount"
                      width={10}
                      height={10}
                      loading="lazy"
                      quality={80}
                      placeholder="blur"
                      blurDataURL={shimmerBlur}
                    />
                    <span className="text-danger text-[10px] font-bold">
                      20%
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="h-px bg-gray-200 mx-6" />

          {/* Detail Exchange */}
          <div className="px-6 py-4">
            <p className="text-sm font-bold text-black mb-3">Detail Exchange</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">Your Coin</span>
                <span className="text-sm font-bold text-black">100 COIN</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">Item Price</span>
                <span className="text-sm font-bold text-danger">
                  - 20 COIN
                </span>
              </div>
            </div>

            {/* Info / Error box */}
            <div
              className={`mt-4 rounded-xl p-3 flex items-start gap-2 ${
                sufficientBalance
                  ? 'bg-info-bg'
                  : 'bg-danger-bg'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  sufficientBalance ? 'bg-info' : 'bg-danger'
                }`}
              >
                <span className="text-white text-[9px] font-bold">
                  {sufficientBalance ? 'i' : '!'}
                </span>
              </div>
              <p
                className={`text-xs leading-relaxed ${
                  sufficientBalance ? 'text-info' : 'text-danger'
                }`}
              >
                {sufficientBalance
                  ? 'Alamat diperlukan untuk pengiriman merchandise fisik.'
                  : 'Insufficient balance. Do missions to get more coins or '}
                {!sufficientBalance && (
                  <span className="underline cursor-pointer">
                    top up via external wallet.
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Shipping Address Form — only when balance is sufficient */}
          {sufficientBalance && (
            <div className="px-6 pb-4">
              <p className="text-sm font-bold text-black mb-4">
                Alamat Pengiriman
              </p>
              <div className="space-y-3">
                {/* Provinsi */}
                <div>
                  <label className="block text-sm font-medium text-black mb-1">
                    Provinsi
                  </label>
                  <input
                    value={provinsi}
                    onChange={(e) => setProvinsi(e.target.value)}
                    placeholder="Masukkan provinsi"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition"
                  />
                </div>

                {/* Kota */}
                <div>
                  <label className="block text-sm font-medium text-black mb-1">
                    Kota
                  </label>
                  <input
                    value={kota}
                    onChange={(e) => setKota(e.target.value)}
                    placeholder="Masukkan kota"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition"
                  />
                </div>

                {/* Kode Pos */}
                <div>
                  <label className="block text-sm font-medium text-black mb-1">
                    Kode Pos
                  </label>
                  <input
                    value={kodePos}
                    onChange={(e) => setKodePos(e.target.value)}
                    placeholder="Masukkan kode pos"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition"
                  />
                </div>

                {/* Alamat Lengkap */}
                <div>
                  <label className="block text-sm font-medium text-black mb-1">
                    Alamat Lengkap
                  </label>
                  <div className="relative">
                    <textarea
                      value={alamatLengkap}
                      onChange={(e) =>
                        setAlamatLengkap(e.target.value.slice(0, 200))
                      }
                      placeholder="Masukkan alamat lengkap"
                      rows={3}
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition resize-none"
                    />
                    <span className="absolute bottom-2 right-3 text-muted-light text-[10px]">
                      {alamatLengkap.length}/200
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Fixed Bottom Button ── */}
        <div className="flex-shrink-0 px-6 pb-6 pt-3 bg-white">
          {sufficientBalance ? (
            <button
              onClick={() => { onClose(); router.push('/merchandise/success'); }}
              className="relative w-full h-12 cursor-pointer group overflow-hidden rounded-full"
            >
              {/* Green diamonds */}
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-accent text-lg z-10">
                ✦
              </span>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-accent text-lg z-10">
                ✦
              </span>
              {/* Gradient bg */}
              <div
                className="absolute inset-0 rounded-full transition-opacity group-hover:opacity-90 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, #2b076e 0%, #844dff 100%)',
                }}
              />
              <span className="relative z-10 text-white font-bold text-sm pointer-events-none">
                Exchange Now
              </span>
            </button>
          ) : (
            <button
              disabled
              className="w-full h-12 rounded-full bg-gray-200 text-gray-400 font-bold text-sm cursor-not-allowed"
            >
              Exchange Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
