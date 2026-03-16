'use client';
import { useEffect, useState } from 'react';
import { LoginButton } from '@/components/atoms/LoginButton';
import { ButtonClose } from '@/components/atoms/ButtonClose';
import { ElementFrame } from '@/components/atoms/ElementFrame';

interface EditAddressModalProps {
  open: boolean;
  onClose: () => void;
}

export function EditAddressModal({ open, onClose }: EditAddressModalProps) {
  const [provinsi, setProvinsi] = useState('');
  const [kota, setKota] = useState('');
  const [kodePos, setKodePos] = useState('');
  const [alamatLengkap, setAlamatLengkap] = useState('');

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-999999 flex items-center justify-center px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <ElementFrame
        variant="mobile"
        withOverlay
        className="z-10 w-full max-w-lg shadow-2xl animate-zoom-in flex flex-col h-auto"
        style={{ maxHeight: '90svh' }}
      >
        {/* Header */}
        <div className="shrink-0">
          <div className="relative flex items-center justify-center px-6 pt-6 pb-4">
            <h2 className="font-bold text-lg text-black">Ubah Alamat</h2>
            <ButtonClose
              onClick={onClose}
              size={44}
              className="absolute right-8 top-5"
            />
          </div>
          <div className="h-px bg-gray-200 mx-6" />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
          {/* Info banner */}
          <div className="rounded-xl p-3 flex items-start gap-2 bg-info-bg">
            <div className="w-4 h-4 rounded-full bg-info flex items-center justify-center shrink-0 mt-0.5">
              <span className="text-white text-[9px] font-bold">i</span>
            </div>
            <p className="text-xs leading-relaxed text-info">
              Alamat diperlukan untuk pengiriman merchandise fisik.
            </p>
          </div>

          <p className="text-sm font-bold text-black">Alamat Pengiriman</p>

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
                onChange={(e) => setAlamatLengkap(e.target.value.slice(0, 200))}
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

        {/* Footer */}
        <div className="shrink-0 px-6 pb-6 pt-3">
          <LoginButton
            onClick={onClose}
            label="Simpan Perubahan"
            className="w-full h-10"
          />
        </div>
      </ElementFrame>
    </div>
  );
}
