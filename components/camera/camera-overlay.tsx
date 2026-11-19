import { RefObject } from "react";
import { overlayCorners } from "@/lib/data";

type CameraOverlayProps = {
  frameRef?: RefObject<HTMLDivElement | null>;
}

const CameraOverlay = ({ frameRef }: CameraOverlayProps) => {
  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
      <div ref={frameRef} className="relative w-[84%] aspect-[1.586] max-w-3xl">
        {
          overlayCorners.map((pos: string, i: number) => (
            <div
              key={i}
              className={`absolute w-10 h-10 rounded-sm ${pos} border-white transition-colors duration-200`}
            />
          ))}
      </div>

      <div className="absolute bottom-20 left-0 right-0 flex flex-col items-center gap-2 px-6">
        <p className="text-white text-xs font-mono font-medium bg-black/50 px-3 py-1.5 rounded-sm">
          place the lesion in the center of the frame
        </p>
      </div>
      <div className="absolute top-6 left-0 right-0 flex justify-center px-6">
        <p className="text-white text-xs font-mono text-center bg-black/40 px-3 py-1 rounded-sm">
          Ensure good lighting, avoid glare
        </p>
      </div>
    </div>
  );
};

export default CameraOverlay;