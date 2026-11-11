"use client";

import { TriangleAlert } from "lucide-react";
import ImageUpload from "@/components/forms/image-upload";
import Button from "@/components/ui/button";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { uploadFormSchema, UploadFormInput } from "@/lib/schemas/image";
import Spinner from "@/components/shared/spinner";
import { useRouter } from "next/navigation";
import { analyze } from "@/app/actions/analyze";
import { originalPhotoKey, removeOriginalPhoto, saveOriginalPhoto } from "@/lib/original-photo-storage";
import { useSessionStorage } from "@/hooks/use-session-storage";

type ImageUploadFormProps = {
  consentAccepted: boolean;
  onRequestConsent: () => void;
};

const ImageUploadForm = ({ consentAccepted, onRequestConsent }: ImageUploadFormProps) => {
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<UploadFormInput>({
    resolver: zodResolver(uploadFormSchema),
    reValidateMode: "onSubmit",
    defaultValues: {
      image: null,
      consent: false as unknown as true,
    },
  })
  const router = useRouter();
  const { clearSessionStorage } = useSessionStorage("sessions", null);
  
  // users can only submit when the checkbox is checked
  // disabled as this ia a React hookform api issue
  // eslint-disable-next-line react-hooks/incompatible-library
  const isChecked = watch('consent')

  const onSubmit = async (data: UploadFormInput) => {
    if (!data.image) {
      return;
    }

    const formData = new FormData();
    formData.append('image', data.image);
    formData.append('consent', String(data.consent));

    const result = await analyze(formData);

    if (!result.success) {
      setError("root.serverError", { message: result.error });
      return;
    }
    
    const sessionId = crypto.randomUUID();

    try {
      await saveOriginalPhoto(sessionId, data.image);
      sessionStorage.setItem(`dermasight-analysis-${sessionId}`, JSON.stringify(result.data));
    } catch {
      removeOriginalPhoto(sessionId);
      setError("root.serverError", { message: "Could not save this session in the browser. Try a smaller photo or free up browser storage." });
      return;
    }

    // Retire previous sessions only after the replacement is safely stored.
    // Opening the upload form or a failed submission must preserve results/chat.
    clearSessionStorage([
      `dermasight-analysis-${sessionId}`,
      originalPhotoKey(sessionId),
    ]);

    router.push(`/app/${sessionId}`);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col items-start gap-6">
      {isSubmitting && (
        <div
          className="pointer-events-none fixed inset-0 z-50 isolate h-dvh w-screen overflow-hidden"
        >
          <div
            className="absolute inset-0 animate-pulse inset-shadow-[0_0_48px_8px] inset-shadow-blue-600 [animation-duration:0.7s] motion-reduce:animate-none"
          />
        </div>
      )}
      <ImageUpload
        setValue={setValue}
        error={errors.image?.message}
        consentAccepted={consentAccepted}
        onRequestConsent={onRequestConsent}
      />
      <div className="w-full flex flex-col gap-4 mt-4">
        <div className="w-full flex flex-col">
          <div className="w-full flex items-start gap-2">
            <input
              type="checkbox"
              id="consent"
              {...register('consent')}
              className="accent-stone-700 mt-0.5 sm:mt-1"
            />
            <label htmlFor="consent" className="text-xs sm:text-sm text-stone-500 font-mono">
              I understand that Dermasight is a research prototype and its results,
              including AI-generated recommendations, are not a substitute for
              professional medical diagnosis.
            </label>
          </div>
          {errors.consent && <p className="text-xs font-mono text-red-400 mt-3"><TriangleAlert className="inline w-3 h-3 mb-1 mr-1" />{errors.consent.message}</p>}
          {errors.root?.serverError && <p className="text-xs font-mono text-red-400 mt-3"><TriangleAlert className="inline w-3 h-3 mb-1 mr-1" />{errors.root.serverError.message}</p>}
        </div>
        <div className="w-full flex justify-center gap-1">
          <Button variant="secondary" className="w-full" asChild>
            <Link href="/">Cancel</Link>
          </Button>
          <Button
            className="w-full"
            type="submit"
            disabled={!isChecked || isSubmitting}
          >
            {isSubmitting ? <p className="flex items-center gap-2"><Spinner />Analyzing</p> : 'Analyze'}
          </Button>
        </div>
      </div>
    </form>
  );
};

export default ImageUploadForm;
