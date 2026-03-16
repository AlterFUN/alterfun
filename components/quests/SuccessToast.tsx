/**
 * Temporary success toast notification shown after quest submission.
 * Renders a fixed banner at the top of the viewport with a checkmark
 * icon and confirmation message.
 */

interface SuccessToastProps {
  show: boolean;
}

export function SuccessToast({ show }: SuccessToastProps) {
  if (!show) return null;

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[9999999] animate-fade-in">
      <div className="flex items-center gap-2 bg-success text-white px-5 py-3 rounded-xl shadow-lg">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <span className="text-sm font-bold">Thank you for your submission.</span>
      </div>
    </div>
  );
}
