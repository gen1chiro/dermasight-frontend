"use client"

import { RefObject } from 'react';
import CameraOverlay from "@/components/camera/camera-overlay";
import { X } from "lucide-react";

type CameraProps = {
  isOpen: boolean;
  videoRef: RefObject<HTMLVideoElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  frameRef: RefObject<HTMLDivElement | null>;
  onCapture: () => void;
  onClose: () => void;
}

const Camera = ({ isOpen, videoRef, canvasRef, frameRef, onCapture, onClose }: CameraProps) => {
  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black w-dvw h-dvh ${isOpen ? "":  "hidden"}`}>
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 text-white"
        aria-label="Close camera"
      >
        <X className="w-5 h-5" />
      </button>
      <div className="h-[98%] max-w-[98%] rounded-2xl overflow-hidden relative">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="h-full w-full object-cover"
        />
        <CameraOverlay frameRef={frameRef} />
        <div className="absolute bottom-4 left-0 right-0 flex justify-center pointer-events-auto">
          <button
            type="button"
            onClick={onCapture}
            className="w-12 h-12 rounded-full bg-white border-4 border-gray-300 active:scale-95 transition-transform"
            aria-label="Capture photo"
          />
        </div>
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default Camera;
