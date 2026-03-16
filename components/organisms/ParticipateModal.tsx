'use client';
import { useState, useEffect } from 'react';
import { Upload } from 'lucide-react';
import { ButtonClose } from '@/components/atoms/ButtonClose';
import { ElementFrame } from '@/components/atoms/ElementFrame';
import { SubmitButton } from '@/components/atoms/SubmitButton';
import { LoginButton } from '../atoms';

interface ParticipateModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export function ParticipateModal({
  open,
  onClose,
  onSubmit,
}: ParticipateModalProps) {
  const [submissionLink, setSubmissionLink] = useState('');
  const [email, setEmail] = useState('');
  const [catatan, setCatatan] = useState('');
  const [fileName, setFileName] = useState('');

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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const handleSubmit = () => {
    onSubmit();
    onClose();
    // Reset form
    setSubmissionLink('');
    setEmail('');
    setCatatan('');
    setFileName('');
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center px-2 sm:px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <ElementFrame
        variant="mobile"
        withOverlay
        className="z-10 w-full max-w-lg shadow-2xl animate-zoom-in flex flex-col"
        style={{ maxHeight: '90svh' }}
      >
        {/* ── Fixed Header ── */}
        <div className="shrink-0">
          <div className="relative flex items-center justify-center px-6 pt-6 pb-4">
            <h2 className="font-bold text-lg text-black">Participate</h2>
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
          <div className="px-6 py-5 space-y-5">
            {/* Submission Link */}
            <div>
              <label className="block text-sm font-bold text-black mb-2">
                Submission Link
              </label>
              <input
                type="url"
                value={submissionLink}
                onChange={(e) => setSubmissionLink(e.target.value)}
                placeholder="Enter your submission link"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-black outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition placeholder:text-muted-light"
              />
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-bold text-black mb-2">
                Upload File
              </label>
              <label className="flex flex-col items-center justify-center w-full h-[120px] border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-brand transition-colors bg-muted-faint">
                <input
                  type="file"
                  accept=".jpeg,.jpg,.png,.pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
                {fileName ? (
                  <div className="flex flex-col items-center gap-1 px-4">
                    <div className="w-10 h-10 rounded-full bg-info-bg flex items-center justify-center">
                      <Upload size={18} className="text-brand" />
                    </div>
                    <p className="text-sm text-black font-medium truncate max-w-[200px]">
                      {fileName}
                    </p>
                    <p className="text-[10px] text-muted-light">
                      Click to change file
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-10 h-10 rounded-full bg-info-bg flex items-center justify-center">
                      <Upload size={18} className="text-brand" />
                    </div>
                    <p className="text-sm text-muted">
                      Drag & drop or{' '}
                      <span className="text-brand font-bold">browse</span>
                    </p>
                    <p className="text-[10px] text-muted-light">
                      JPEG, PNG, or PDF (up to 10 MB)
                    </p>
                  </div>
                )}
              </label>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-bold text-black mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-black outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition placeholder:text-muted-light"
              />
            </div>

            {/* Catatan (Notes) */}
            <div>
              <label className="block text-sm font-bold text-black mb-2">
                Catatan
              </label>
              <div className="relative">
                <textarea
                  value={catatan}
                  onChange={(e) => setCatatan(e.target.value.slice(0, 200))}
                  placeholder="Add notes (optional)"
                  rows={3}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-black outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition resize-none placeholder:text-muted-light"
                />
                <span className="absolute bottom-2 right-3 text-muted-light text-[10px]">
                  {catatan.length}/200
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Fixed Bottom Button ── */}
        <div className="shrink-0 px-6 pb-6 pt-3">
          {/* <SubmitButton
            onClick={handleSubmit}
            label="Submit Now"
            disabled={!submissionLink.trim() || !email.trim()}
            className="w-full h-12"
          /> */}
          <LoginButton
            onClick={handleSubmit}
            label="Submit Now"
            className="w-full h-12"
          />
        </div>
      </ElementFrame>
    </div>
  );
}
