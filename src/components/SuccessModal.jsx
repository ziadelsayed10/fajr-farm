import { useEffect } from "react";

export default function SuccessModal({ onClose }) {
  // Auto-close after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    // Click anywhere on the backdrop to close
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      {/* Stop propagation so clicking inside the card doesn't close it immediately */}
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-10 flex flex-col items-center text-center animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Green circle checkmark */}
        <div className="w-28 h-28 rounded-full bg-green-100 flex items-center justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
        <p className="text-gray-800 text-xl font-bold mb-2">
          لقد تم تقديم طلب تسجيلكم على منصة فجر انترناشيونال بنجاح
        </p>
        <p className="text-gray-500 text-base">
          سيقوم أحد ممثلينا بالتواصل مفكم في أقرب وقت
        </p>
      </div>
    </div>
  );
}
