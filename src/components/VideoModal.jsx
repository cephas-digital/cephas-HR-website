import { useEffect } from "react";
import { X } from "lucide-react";

const VideoModal = ({ isOpen, onClose, src }) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close video"
          className="absolute -top-10 right-0 cursor-pointer text-white"
        >
          <X size={28} />
        </button>

        <video
          src={src}
          controls
          autoPlay
          playsInline
          className="w-full rounded-xl bg-black"
        />
      </div>
    </div>
  );
};

export default VideoModal;