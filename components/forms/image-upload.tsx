import {Info, TriangleAlert} from "lucide-react";
import {useState} from "react";
import ImageInput from "@/components/forms/image-input";
import {exampleImages} from "@/lib/data";
import ExampleImage from "@/components/forms/example-image";
import {imageFileSchema} from "@/lib/schemas/image";

type ImageUploadProps = {
  setValue: (name: 'image', value: File | null) => void;
  error: string | undefined;
}

const ImageUpload = ({ setValue, error }: ImageUploadProps) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileInfo, setFileInfo] = useState<{ name: string; size: number } | null>(null);
  const [selectedExampleId, setSelectedExampleId] = useState<number | null>(null);
  const [errors, setErrors] = useState<string>("");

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

  // Handle file upload from user
  const handleFileUpload = (file: File) => {
    setErrors("");
    setValue('image', null);
    if (preview) URL.revokeObjectURL(preview);

    const result = imageFileSchema.safeParse(file);

    if (!result.success) {
      setErrors(result.error.issues.map((e) => e.message).join(" "));
      return;
    }

    // Preprocess step for image quality goes here

    const objectUrl = URL.createObjectURL(file);
    acceptFile(file, objectUrl);
  }

  // Handle example image selection
  const handleExampleSelect = async (exampleImage: typeof exampleImages[number]) => {
    setErrors("");
    setValue('image', null);
    if (preview) URL.revokeObjectURL(preview);

    try {
      const res = await fetch(exampleImage.src);
      const blob = await res.blob();
      const filename = exampleImage.src.split('/').pop()!;
      const file = new File([blob], filename, { type: blob.type });

      // No preprocessing step needed for example images

      setSelectedExampleId(exampleImage.id);
      acceptFile(file, exampleImage.src);
    } catch {
      setErrors('Could not load example image. Please try again.');
    }
  }

  return (
    <>
      <div className="w-full flex flex-col gap-1">
        <h2 className="text-lg lg:text-2xl">Upload an Image</h2>
        <ImageInput
          onFileSelect={handleFileUpload}
          preview={preview}
          fileInfo={fileInfo}
          errors={errors}
          clearFile={clearFile}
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
          {/*placeholders for example images*/}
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