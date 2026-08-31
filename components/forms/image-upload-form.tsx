"use client";

import {TriangleAlert} from "lucide-react";
import ImageUpload from "@/components/forms/image-upload";
import Button from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { uploadFormSchema, UploadFormInput } from "@/lib/schemas/image";
import Spinner from "@/components/shared/spinner";
import { useRouter } from "next/navigation";

const ImageUploadForm = () => {
  const {
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<UploadFormInput>({
    resolver: zodResolver(uploadFormSchema),
    defaultValues: {
      image: null,
      consent: undefined,
    },
  })
  const router = useRouter();

  const onSubmit = async () => {
    // Simulate loading
    const delay = 2000
    await new Promise((resolve) => setTimeout(resolve, delay));

    // Handle form submission here
    // Sample to navigate to another page after submission
    router.push("/app/123");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col items-start gap-6">
      <ImageUpload setValue={setValue} error={errors.image?.message} />
      <div className="w-full flex flex-col gap-4 mt-4">
        <div className="w-full flex flex-col">
          <div className="w-full flex items-start gap-2">
            <input
              type="checkbox"
              id="consent"
              onChange={(e) =>
                setValue('consent', e.target.checked as true)
              }
              className="accent-stone-700 mt-[2px] sm:mt-1"
            />
            <label htmlFor="consent" className="text-xs sm:text-sm text-stone-500 font-mono">
              I understand that Dermasight is a research prototype and its results,
              including AI-generated recommendations, are not a substitute for
              professional medical diagnosis.
            </label>
          </div>
          {errors.consent && <p className="text-xs font-mono text-red-400 mt-3"><TriangleAlert className="inline w-3 h-3 mb-1 mr-1" />{errors.consent.message}</p>}
        </div>
        <div className="w-full flex justify-center gap-1">
          <Button variant="secondary" className="w-full" asChild>
            <Link href="/">Cancel</Link>
          </Button>
          <Button
            className="w-full"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? <p className="flex items-center gap-2"><Spinner />Analyzing</p> : 'Analyze'}
          </Button>
        </div>
      </div>
    </form>
  );
};

export default ImageUploadForm;