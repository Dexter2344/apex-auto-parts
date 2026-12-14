import { CheckCircle2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-[calc(100vw-2.5rem)]"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="bg-[#17191E] border border-[#2F3340] rounded-lg p-4 apex-shadow flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3 min-w-0">
            <CheckCircle2 className="w-5 h-5 text-[#22C55E] shrink-0" aria-hidden="true" />
            <p className="text-sm font-medium text-[#F4F5F7] truncate">{toast.message}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {toast.actionLabel && toast.actionPath && (
              <Link
                to={toast.actionPath}
                onClick={() => dismissToast(toast.id)}
                className="text-sm font-semibold text-[#EF4444] hover:underline whitespace-nowrap"
              >
                {toast.actionLabel}
              </Link>
            )}
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#8E95A3] hover:text-white p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
