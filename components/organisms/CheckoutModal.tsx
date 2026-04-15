'use client';
import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LoginButton } from '@/components/atoms/LoginButton';
import { ButtonClose } from '@/components/atoms/ButtonClose';
import { ElementFrame } from '@/components/atoms/ElementFrame';
import { getStrapiMediaUrl } from '@/lib/strapi';
import { useAccount } from '@/hooks/use-account';
import type { Merchandise } from '@/types/strapi';

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
  merchandise: Merchandise | null;
  userDocumentId: string | null;
  coinBalance: number;
  selectedSize: string;
  onSelectedSizeChange: (size: string) => void;
}

export function CheckoutModal({
  open,
  onClose,
  merchandise,
  userDocumentId,
  coinBalance,
  selectedSize,
  onSelectedSizeChange,
}: CheckoutModalProps) {
  const router = useRouter();
  const { login } = useAccount();
  const [provinsi, setProvinsi] = useState('');
  const [kota, setKota] = useState('');
  const [kodePos, setKodePos] = useState('');
  const [alamatLengkap, setAlamatLengkap] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const price = merchandise?.price ?? 0;
  const sufficientBalance = !!userDocumentId && coinBalance >= price;
  const isLoggedIn = !!userDocumentId;

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      setError(null);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  const thumbnailUrl = getStrapiMediaUrl(merchandise?.images?.[0]);

  const discountPct = merchandise?.discount ?? 0;
  const originalPrice = merchandise?.original_price ?? price;
  const hasSizeOptions = !!merchandise?.sizes?.length;
  const isSizeValid = !hasSizeOptions || !!selectedSize;

  const handleExchange = async () => {
    if (!merchandise || !userDocumentId) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          merchandiseDocumentId: merchandise.documentId,
          userDocumentId,
          quantity: 1,
          size: hasSizeOptions ? selectedSize : null,
          province: provinsi,
          city: kota,
          postal_code: kodePos,
          full_address: alamatLengkap,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Exchange failed. Please try again.');
        return;
      }

      onClose();
      router.push('/merchandise/success');
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const canSubmit =
    isLoggedIn &&
    sufficientBalance &&
    isSizeValid &&
    provinsi.trim() &&
    kota.trim() &&
    kodePos.trim() &&
    alamatLengkap.trim() &&
    !loading;

  return (
    <div className="fixed inset-0 z-999999 flex items-center justify-center px-2 sm:px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal card */}
      <ElementFrame
        withOverlay
        className="z-10 w-full max-w-sm sm:max-w-5xl animate-zoom-in shadow-2xl flex flex-col"
        style={{ maxHeight: '90svh' }}
      >
        {/* ── Fixed Header ── */}
        <div className="shrink-0">
          <div className="relative flex items-center justify-center px-6 pt-6 pb-4">
            <h2 className="font-bold text-lg text-black">Checkout</h2>
            <ButtonClose
              onClick={onClose}
              size={44}
              className="absolute right-8 top-5"
            />
          </div>
          <div className="h-px bg-gray-200 mx-6" />
        </div>

        {/* ── Scrollable Content ── */}
        <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
          <div className="px-6 py-4 lg:grid lg:grid-cols-2 lg:gap-10 lg:items-start">
            {/* Right column: Item + Exchange Detail */}
            <div className="order-1 lg:order-2">
              <div className="pb-4 border-b border-gray-200">
                <p className="text-sm font-bold text-black mb-3">Item</p>
                <div className="flex gap-3 items-start">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-white shrink-0 flex items-center justify-center border border-gray-100">
                    <Image
                      src={thumbnailUrl}
                      alt={merchandise?.title ?? 'Product'}
                      width={56}
                      height={56}
                      className="object-contain"
                      loading="lazy"
                      quality={80}
                      placeholder="blur"
                      blurDataURL={shimmerBlur}
                      unoptimized={process.env.NODE_ENV === 'development'}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-muted text-[10px] mb-1 truncate">
                      {merchandise?.creator?.name
                        ? `By ${merchandise.creator.name}`
                        : ''}{' '}
                      {merchandise?.chapter?.title
                        ? `| ${merchandise.chapter.title}`
                        : ''}
                    </p>
                    <div className="flex items-center gap-1 mb-1 flex-wrap">
                      <p className="text-black font-bold text-sm">
                        {merchandise?.title ?? 'Merchandise'}
                      </p>
                      {selectedSize && (
                        <span className="text-muted-light text-xs px-1.5 py-0.5 rounded bg-gray-100">
                          {selectedSize}
                        </span>
                      )}
                      <span className="text-muted-light text-xs px-1.5 py-0.5 rounded bg-gray-100">
                        x1
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-black font-bold text-lg leading-none">
                        {price} COIN
                      </span>
                      {discountPct > 0 && (
                        <>
                          <span className="text-muted-light text-xs line-through">
                            {originalPrice} COIN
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
                              {discountPct}%
                            </span>
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Size selector */}
              {merchandise?.sizes && merchandise.sizes.length > 0 && (
                <div className="pt-4 pb-4 border-b border-gray-200">
                  <p className="text-sm font-bold text-black mb-2">Size</p>
                  <div className="flex gap-2 flex-wrap">
                    {merchandise.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => onSelectedSizeChange(s)}
                        type="button"
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                          selectedSize === s
                            ? 'border-brand bg-brand/10 text-brand'
                            : 'border-gray-200 text-muted hover:border-brand/40'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Exchange detail */}
              <div className="pt-4">
                <p className="text-sm font-bold text-black mb-3">
                  Exchange Detail
                </p>
                <div className="pt-3 border-t border-gray-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted">Your Coin</span>
                    <span className="text-sm font-bold text-black">
                      {isLoggedIn ? `${coinBalance} COIN` : '— (not logged in)'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted">Item Price</span>
                    <span className="text-sm font-bold text-danger">
                      - {price} COIN
                    </span>
                  </div>
                  {isLoggedIn && (
                    <div className="flex items-center justify-between pt-1 border-t border-gray-100">
                      <span className="text-sm text-muted">Remaining</span>
                      <span
                        className={`text-sm font-bold ${sufficientBalance ? 'text-black' : 'text-danger'}`}
                      >
                        {coinBalance - price} COIN
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Left column: Status banner + Address form */}
            <div className="order-2 mt-4 lg:mt-0 lg:order-1">
              {/* Status banner */}
              <div
                className={`rounded-xl p-3 flex items-start gap-2 mb-5 ${
                  !isLoggedIn
                    ? 'bg-gray-100'
                    : sufficientBalance
                      ? 'bg-info-bg'
                      : 'bg-danger-bg'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    !isLoggedIn
                      ? 'bg-gray-400'
                      : sufficientBalance
                        ? 'bg-info'
                        : 'bg-danger'
                  }`}
                >
                  <span className="text-white text-[9px] font-bold">
                    {sufficientBalance ? 'i' : '!'}
                  </span>
                </div>
                <p
                  className={`text-xs leading-relaxed ${
                    !isLoggedIn
                      ? 'text-gray-600'
                      : sufficientBalance
                        ? 'text-info'
                        : 'text-danger'
                  }`}
                >
                  {!isLoggedIn
                    ? 'Please log in to exchange merchandise.'
                    : sufficientBalance
                      ? 'Alamat diperlukan untuk pengiriman merchandise fisik.'
                      : `Insufficient balance. You need ${price} COIN but only have ${coinBalance} COIN.`}
                </p>
              </div>

              {/* Error message */}
              {error && (
                <div className="mb-4 rounded-xl p-3 bg-danger-bg">
                  <p className="text-xs text-danger">{error}</p>
                </div>
              )}

              {/* Address form — only show when logged in and sufficient balance */}
              {isLoggedIn && sufficientBalance && (
                <div>
                  <p className="text-sm font-bold text-black mb-4">
                    Alamat Pengiriman
                  </p>
                  <div className="pt-3 border-t border-gray-200 space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-black mb-1">
                        Provinsi <span className="text-danger">*</span>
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
                        Kota <span className="text-danger">*</span>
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
                        Kode Pos <span className="text-danger">*</span>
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
                        Alamat Lengkap <span className="text-danger">*</span>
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
        <div className="shrink-0 px-6 pb-6 pt-3 md:flex md:justify-center md:items-center">
          {!isLoggedIn ? (
            <LoginButton
              onClick={login}
              label="Login to Exchange"
              className="md:w-1/2 h-10 w-full"
            />
          ) : canSubmit ? (
            <LoginButton
              onClick={handleExchange}
              label={loading ? 'Processing…' : 'Exchange Now'}
              className="md:w-1/2 h-10 w-full"
            />
          ) : (
            <button
              disabled
              className="md:w-1/2 w-full h-10 rounded-full bg-gray-200 text-gray-400 font-bold text-sm cursor-not-allowed"
            >
              {!sufficientBalance ? 'Insufficient Balance' : 'Fill All Fields'}
            </button>
          )}
        </div>
      </ElementFrame>
    </div>
  );
}
