import {Info, TriangleAlert} from "lucide-react";
import {useRef, useState} from "react";
import ImageInput from "@/components/forms/image-input";
import Camera from "@/components/camera/camera";
import {exampleImages} from "@/lib/data";
import ExampleImage from "@/components/forms/example-image";
import {imageFileSchema} from "@/lib/schemas/image";
import {checkQuality} from "@/app/actions/check-quality";

type ImageUploadProps = {
  setValue: (name: 'image', value: File | null) => void;
  error: string | undefined;
  consentAccepted: boolean;
  onRequestConsent: () => void;
}

const ImageUpload = ({ setValue, error, consentAccepted, onRequestConsent }: ImageUploadProps) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileInfo, setFileInfo] = useState<{ name: string; size: number } | null>(null);
  const [selectedExampleId, setSelectedExampleId] = useState<number | null>(null);
  const [errors, setErrors] = useState<string>("");
  const [cameraOpen, setCameraOpen] = useState<boolean>(false);
  const [qualityChecking, setQualityChecking] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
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

  const handleFileUpload = async (file: File) => {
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

    const qualityResult = await checkQuality(file);

    setQualityChecking(false);

    if (!qualityResult.success) {
      setErrors(qualityResult.error);
      return;
    }

    if (!qualityResult.data.passed) {
      setErrors("Image is too blurry. Please use a sharper, well-lit photo.");
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    acceptFile(file, objectUrl);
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

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0);

    canvas.toBlob(
      (blob: Blob | null) => {
        if (!blob) return;
        const timestamp = Date.now();
        const file = new File([blob], `photo-${timestamp}.jpg`, { type: 'image/jpeg' });
        stopCamera();
        setCameraOpen(false);
        handleFileUpload(file);
      },
      'image/jpeg',
      0.95
    );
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
