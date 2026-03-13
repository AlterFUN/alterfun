'use client';
import { useState, useEffect } from 'react';
import { X, Upload } from 'lucide-react';

interface ParticipateModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export function ParticipateModal({ open, onClose, onSubmit }: ParticipateModalProps) {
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
    return () => { document.body.style.overflow = ''; };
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
    <div className="fixed inset-0 z-[999999] flex items-end sm:items-center justify-center px-2 sm:px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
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
            <h2 className="font-bold text-lg text-black">Participate</h2>
            <button
              onClick={onClose}
              className="absolute right-4 w-8 h-8 bg-[#844DFF] rounded-lg flex items-center justify-center cursor-pointer hover:bg-[#7040e0] transition-colors"
            >
              <X size={16} className="text-white" />
            </button>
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
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-black outline-none focus:border-[#844DFF] focus:ring-2 focus:ring-[#844DFF]/20 transition placeholder:text-[#A3A3A3]"
              />
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-bold text-black mb-2">
                Upload File
              </label>
              <label className="flex flex-col items-center justify-center w-full h-[120px] border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-[#844DFF] transition-colors bg-[#FAFAFA]">
                <input
                  type="file"
                  accept=".jpeg,.jpg,.png,.pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
                {fileName ? (
                  <div className="flex flex-col items-center gap-1 px-4">
                    <div className="w-10 h-10 rounded-full bg-[#EBF1FF] flex items-center justify-center">
                      <Upload size={18} className="text-[#844DFF]" />
                    </div>
                    <p className="text-sm text-black font-medium truncate max-w-[200px]">{fileName}</p>
                    <p className="text-[10px] text-[#A3A3A3]">Click to change file</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-10 h-10 rounded-full bg-[#EBF1FF] flex items-center justify-center">
                      <Upload size={18} className="text-[#844DFF]" />
                    </div>
                    <p className="text-sm text-[#5C5C5C]">
                      Drag & drop or <span className="text-[#844DFF] font-bold">browse</span>
                    </p>
                    <p className="text-[10px] text-[#A3A3A3]">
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
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-black outline-none focus:border-[#844DFF] focus:ring-2 focus:ring-[#844DFF]/20 transition placeholder:text-[#A3A3A3]"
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
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-black outline-none focus:border-[#844DFF] focus:ring-2 focus:ring-[#844DFF]/20 transition resize-none placeholder:text-[#A3A3A3]"
                />
                <span className="absolute bottom-2 right-3 text-[#A3A3A3] text-[10px]">
                  {catatan.length}/200
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Fixed Bottom Button ── */}
        <div className="flex-shrink-0 px-6 pb-6 pt-3 bg-white">
          <button
            onClick={handleSubmit}
            className="relative w-full h-12 cursor-pointer group overflow-hidden rounded-full"
          >
            {/* Green diamonds */}
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00E68A] text-lg z-10">
              ✦
            </span>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#00E68A] text-lg z-10">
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
              Submit Now
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
