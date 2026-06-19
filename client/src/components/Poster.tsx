import React, { useState, useEffect } from "react";
import { X, Bell } from "lucide-react"; // Optional: Install lucide-react for clean icons
import mdr from "../assets/MDR.webp"; 

interface PosterProps {
  title?: string;
  onClose?: () => void;
}

export const Poster: React.FC<PosterProps> = ({
  title = "Official Notice & Guidelines",
  onClose,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // Trigger the notification immediately upon mounting
  useEffect(() => {
    setIsOpen(true);
    // Optional: Prevent background scrolling when modal is open
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    if (onClose) onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-999 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      {/* A4 Ratio Container:
        - aspect-[1/1.414] enforces the exact A4 dimensions on desktop.
        - max-h-[90vh] keeps it from clipping vertically on shorter screens.
        - w-full max-w-4xl handles responsiveness on mobile.
      */}
      <div className="relative flex flex-col bg-white text-gray-800 shadow-2xl rounded-lg border border-gray-200 w-full max-w-lg  lg:max-w-xl  max-h-[95vh] md:max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-2 border-b border-gray-100 bg-gray-50 shrink-0">
          <div className="flex items-center gap-2">
            <Bell className="w-3 h-3 text-blue-600" />
            <h2 className="text-base font-bold tracking-tight text-gray-900">
              {title}
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close notification"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable A4 Body Content */}
        <div className=" overflow-y-auto md:p-2 space-y-6 text-sm md:text-base leading-relaxed">
          <img src={mdr} alt="MDR" className="w-full h-auto  rounded-md border border-gray-300" />
        </div>
      </div>
    </div>
  );
};

export default Poster;
