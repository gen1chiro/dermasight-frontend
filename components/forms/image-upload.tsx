import {Info, TriangleAlert} from "lucide-react";
import {useRef, useState} from "react";
import ImageInput from "@/components/forms/image-input";
import Camera from "@/components/camera/camera";
import {exampleImages} from "@/lib/data";
import ExampleImage from "@/components/forms/example-image";
import {imageFileSchema} from "@/lib/schemas/image";
import {checkQuality} from "@/app/actions/check-quality";
import {decodeImage} from "@/lib/original-photo-storage";
import { isHeic } from "@/lib/original-photo-storage";

type ImageUploadProps = {
  setValue: (name: 'image', value: File | null) => void;
  error: string | undefined;
  consentAccepted: boolean;
  onRequestConsent: () => void;
}

async function convertHeicToJpeg(file: File): Promise<File> {
  const bitmap = await decodeImage(file);
  try {
    const canvas = document.createElement('canvas');
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;

    const context = canvas.getContext('2d');
    if (!context) throw new Error('Could not create an image canvas.');
    context.drawImage(bitmap, 0, 0);
    const filename = `${file.name.replace(/\.(heic|heif)$/i, '')}.jpg`;
    const jpeg = await canvasToFile(canvas, filename);
    
    if (!jpeg) throw new Error("Could not encode the image as JPEG.");
    return jpeg;
  } finally {
    bitmap.close();
  }
}

const canvasToFile = (canvas: HTMLCanvasElement, name: string): Promise<File | null> =>
  new Promise((resolve) => {
    canvas.toBlob(
      (blob) => resolve(blob ? new File([blob], name, { type: 'image/jpeg' }) : null),
      'image/jpeg',
      0.99
    );
  });

const ImageUpload = ({ setValue, error, consentAccepted, onRequestConsent }: ImageUploadProps) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileInfo, setFileInfo] = useState<{ name: string; size: number } | null>(null);
  const [selectedExampleId, setSelectedExampleId] = useState<number | null>(null);
  const [errors, setErrors] = useState<string>("");
  const [cameraOpen, setCameraOpen] = useState<boolean>(false);
  const [qualityChecking, setQualityChecking] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const acceptFile = (file: File, previewUrl: string) => {
    setPreview(previewUrl);
    setFileInfo({ name: file.name, size: file.size });
    setValue('image', file);
  }

  const clearFile = () => {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setFileInfo(null);
    setSelectedExampleId(null);
    setValue('image', null);
  };

  const handleFileUpload = async (file: File, qualityFile: File = file) => {
    if (!consentAccepted) return;

    setErrors("");
    setValue('image', null);
    if (preview) URL.revokeObjectURL(preview);

    const result = imageFileSchema.safeParse(file);
    if (!result.success) {
      setErrors(result.error.issues.map((e) => e.message).join(" "));
      return;
    }

    setQualityChecking(true);
    try {
      let uploadFile = file;
      if (isHeic(file)) {
        try {
          uploadFile = await convertHeicToJpeg(file);
        } catch {
          setErrors("Cannot convert this HEIC to JPEG.");
          return;
        }

        const jpeg = imageFileSchema.safeParse(uploadFile);
      if (!jpeg.success) {
          setErrors(jpeg.error.issues.map((issue) => issue.message).join(" "));
          return;
        }
      }

      const qualityResult = await checkQuality(
        qualityFile === file ? uploadFile : qualityFile
      );

      if (!qualityResult.success) {
        setErrors(qualityResult.error);
        return;
      }

      if (!qualityResult.data.passed) {
        setErrors("Image is too blurry. Please use a sharper, well-lit photo.");
        return;
      }

      acceptFile(uploadFile, URL.createObjectURL(uploadFile));
    } catch {
      setErrors('Could not check image quality. Please try again.');
    } finally {
      setQualityChecking(false);
    }
  }

  const handleExampleSelect = async (exampleImage: typeof exampleImages[number]) => {
    setErrors("");
    setValue('image', null);
    if (preview) URL.revokeObjectURL(preview);

    try {
      const res = await fetch(exampleImage.src);
      const blob = await res.blob();
      const filename = exampleImage.src.split('/').pop()!;
      const file = new File([blob], filename, { type: blob.type });

      setSelectedExampleId(exampleImage.id);
      acceptFile(file, exampleImage.src);
    } catch {
      setErrors('Could not load example image. Please try again.');
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  }

  const startCamera = async () => {
    if (!consentAccepted) return;

    setErrors("");

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setErrors("Camera not supported on this browser/connection. Try HTTPS.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment',
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraOpen(true);
    } catch (err) {
      const e = err as DOMException;
      setErrors(`${e.name}: ${e.message}`);
    }
  }

  const capturePhoto = async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const vw = video.videoWidth;
    const vh = video.videoHeight;
    if (!vw || !vh) return;

    const videoRect = video.getBoundingClientRect();
    const frameRect = frameRef.current?.getBoundingClientRect();

    let sx = 0;
    let sy = 0;
    let sw = vw;
    let sh = vh;

    if (frameRect && videoRect.width && videoRect.height) {
      const scale = Math.max(videoRect.width / vw, videoRect.height / vh);
      const offsetX = (videoRect.width - vw * scale) / 2;
      const offsetY = (videoRect.height - vh * scale) / 2;

      const frameX = frameRect.left - videoRect.left;
      const frameY = frameRect.top - videoRect.top;

      sx = (frameX - offsetX) / scale;
      sy = (frameY - offsetY) / scale;
      sw = frameRect.width / scale;
      sh = frameRect.height / scale;
    }

    const cx = Math.max(0, sx);
    const cy = Math.max(0, sy);
    const cw = Math.min(sw, vw - cx);
    const ch = Math.min(sh, vh - cy);

    canvas.width = Math.round(cw);
    canvas.height = Math.round(ch);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, cx, cy, cw, ch, 0, 0, canvas.width, canvas.height);

    const fullCanvas = document.createElement('canvas');
    fullCanvas.width = vw;
    fullCanvas.height = vh;

    const fullCtx = fullCanvas.getContext('2d');
    if (!fullCtx) return;

    fullCtx.drawImage(video, 0, 0, vw, vh);

    const timestamp = Date.now();
    const [croppedFile, fullFrameFile] = await Promise.all([
      canvasToFile(canvas, `photo-${timestamp}.jpg`),
      canvasToFile(fullCanvas, `photo-quality-${timestamp}.jpg`),
    ]);

    if (!croppedFile) return;

    stopCamera();
    setCameraOpen(false);
    handleFileUpload(croppedFile, fullFrameFile ?? croppedFile);
  }

  const handleCloseCamera = () => {
    stopCamera();
    setCameraOpen(false);
  }

  return (
    <>
      <Camera
        isOpen={cameraOpen}
        videoRef={videoRef}
        canvasRef={canvasRef}
        frameRef={frameRef}
        onCapture={capturePhoto}
        onClose={handleCloseCamera}
      />
      <div className="w-full flex flex-col gap-1">
        <h2 className="text-lg lg:text-2xl">Upload an Image</h2>
        <ImageInput
          onFileSelect={handleFileUpload}
          onTakePhoto={startCamera}
          preview={preview}
          fileInfo={fileInfo}
          errors={errors}
          clearFile={clearFile}
          loading={qualityChecking}
          consentAccepted={consentAccepted}
          onRequestConsent={onRequestConsent}
        />
        <p className="font-mono text-xs text-stone-500 font-light flex items-start gap-1">
          <Info className="w-3 h-3 mt-[2px]" />
          For best results, use good lighting and a clear, close-up shot of the lesion.
        </p>
        {error && <p className="text-xs font-mono text-red-400 mt-3"><TriangleAlert className="inline w-3 h-3 mb-1 mr-1" />{error}</p>}
      </div>
      <div className="w-full flex flex-col gap-1">
        <h2 className="text-lg lg:text-2xl">Or try it with these example images</h2>
        <div className="w-full flex justify-between gap-[2px] sm:gap-1">
          {
            exampleImages.map(({id, ...image}) => (
              <ExampleImage
                key={id}
                id={id}
                {...image}
                selectedExampleId={selectedExampleId}
                onClick={handleExampleSelect}
              />
            ))
          }
        </div>
      </div>
    </>
  );
};

export default ImageUpload;
