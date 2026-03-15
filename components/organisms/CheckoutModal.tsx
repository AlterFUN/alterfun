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
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-999999 flex items-end sm:items-center justify-center px-2 sm:px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal — constrained height, flex column layout */}
      <div className="relative z-10 w-full max-w-sm sm:max-w-5xl max-h-[90vh] sm:max-h-[88vh] bg-white rounded-3xl animate-zoom-in shadow-2xl mb-0 sm:mb-0 flex flex-col overflow-hidden">
        {/* ── Fixed Header ── */}
        <div className="shrink-0">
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
          <div className="px-6 py-4 lg:grid lg:grid-cols-2 lg:gap-10 lg:items-start">
            <div className="order-1 lg:order-2">
              <div className="pb-4 border-b border-gray-200">
                <p className="text-sm font-bold text-black mb-3">Item</p>
                <div className="flex gap-3 items-start">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-white shrink-0 flex items-center justify-center">
                    <Image
                      src="/assets/merchandise/hoodie.webp"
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

                  <div className="flex-1 min-w-0">
                    <p className="text-muted text-[10px] mb-1 truncate">
                      By Ryuu Nagato | Chapter Egghead Island
                    </p>
                    <div className="flex items-center gap-1 mb-1">
                      <p className="text-black font-bold text-sm">
                        Merchandise Name
                      </p>
                      <span className="text-muted-light text-xs px-1.5 py-0.5 rounded bg-gray-100">
                        M
                      </span>
                      <span className="text-muted-light text-xs px-1.5 py-0.5 rounded bg-gray-100">
                        x1
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-black font-bold text-[32px] leading-none sm:text-sm">
                        20 COIN
                      </span>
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
                        />
                        <span className="text-danger text-[10px] font-bold">
                          20%
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <p className="text-sm font-bold text-black mb-3">
                  Exchange Detail
                </p>
                <div className="pt-3 border-t border-gray-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted">Your Coin</span>
                    <span className="text-sm font-bold text-black">
                      100 COIN
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted">Item Price</span>
                    <span className="text-sm font-bold text-danger">
                      - 20 COIN
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-2 mt-4 lg:mt-0 lg:order-1">
              <div
                className={`rounded-xl p-3 flex items-start gap-2 mb-5 ${
                  sufficientBalance ? 'bg-info-bg' : 'bg-danger-bg'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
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

              {sufficientBalance && (
                <div>
                  <p className="text-sm font-bold text-black mb-4">
                    Alamat Pengiriman
                  </p>
                  <div className="pt-3 border-t border-gray-200 space-y-3">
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

                    <div>
                      <label className="block text-sm font-medium text-black mb-1">
                        Kode Pos
                      </label>
                      <input
                        value={kodePos}
                        onChange={(e) => setKodePos(e.target.value)}
                        placeholder="Masukkan Kode Pos"
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition"
                      />
                    </div>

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
                          rows={4}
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
          </div>
        </div>

        {/* ── Fixed Bottom Button ── */}
        <div className="shrink-0 px-6 pb-6 pt-3 bg-white">
          {sufficientBalance ? (
            <button
              onClick={() => {
                onClose();
                router.push('/merchandise/success');
              }}
              className="w-full flex items-center justify-center cursor-pointer"
            >
              <Image
                src="/assets/merchandise/exchange_now.svg"
                alt="Exchange Now"
                width={120}
                height={48}
                className="object-cover w-62.5 h-auto sm:w-80 transition-transform duration-300 hover:scale-105"
                loading="lazy"
                quality={80}
              />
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
