import { useEffect } from "react";

const VideoModal = ({ isOpen, onClose, videoUrl, title }) => {
  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      {/* Backdrop */}
      <div
        className="absolute inset-0"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4">
        <div className="relative bg-black rounded-xl overflow-hidden shadow-2xl">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 text-white text-2xl hover:text-gray-300 transition"
            aria-label="Close video"
          >
            ✕
          </button>

          {/* Title */}
          {title && (
            <div className="absolute top-4 left-4 z-20 text-white font-semibold text-sm md:text-base">
              {title}
            </div>
          )}

          {/* Video */}
          <div className="aspect-video w-full">
            {videoUrl.includes("youtube") || videoUrl.includes("vimeo") ? (
              <iframe
                src={videoUrl}
                title={title || "Video"}
                className="w-full h-full"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            ) : (
              <video
                src={videoUrl}
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
