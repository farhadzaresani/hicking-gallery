"use client";
import Image from "next/image";
import { IconButton } from ".";
import { CloseIcon } from "../../public/assets/icons";
import type { GalleryImage } from "@/containers/GalleryPage/types";
import { useEffect, useState, useCallback } from "react";

interface GalleryModalProps {
  image: GalleryImage;
  onClose: () => void;
}

export default function GalleryModal({ image, onClose }: GalleryModalProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const startClose = useCallback(() => {
    setIsVisible(false);
  }, []);

  const handlePanelTransitionEnd = useCallback(() => {
    if (!isVisible) onClose();
  }, [isVisible, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        onClick={startClose}
      />

      {/* Panel */}
      <div
        className={`absolute  left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background text-foreground w-full max-w-lg rounded shadow-xl overflow-hidden border border-foreground/10 transition-all duration-300 ${
          isVisible
            ? "opacity-100 scale-100 translate-y-0 ease-out"
            : "opacity-0 scale-95 translate-y-2 ease-in"
        }`}
        onTransitionEnd={handlePanelTransitionEnd}
      >
        <div className="absolute right-3 top-3">
          <IconButton onClick={startClose} aria-label="Close">
            <CloseIcon className="h-5 w-5" />
          </IconButton>
        </div>
        <Image
          src={image.src}
          alt={image.title}
          width={600}
          height={450}
          className="w-full object-contain bg-background"
        />
        <div className="p-5 flex flex-col gap-2">
          <h2 className="text-2xl font-bold text-green-900">{image.title}</h2>
          <p className="text-green-900/80 text-base">{image.description}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {image.tags.map((tag) => (
              <span
                key={tag}
                className="bg-green-100 text-green-900 px-2 py-1 text-xs rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
