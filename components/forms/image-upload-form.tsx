"use client";

import {Info, TriangleAlert} from "lucide-react";
import ImageUpload from "@/components/forms/image-upload";
import Button from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { uploadFormSchema, UploadFormInput } from "@/lib/schemas/image";
import Spinner from "@/components/shared/spinner";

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

  const onSubmit = async () => {
    //simulate loading
    const delay = 2000
    await new Promise((resolve) => setTimeout(resolve, delay));
    // Handle form submission
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col items-start gap-4">
      <div className="w-full flex flex-col gap-1">
        <h2 className="text-lg lg:text-2xl">Upload an Image</h2>
        <ImageUpload onValidImage={(file) => setValue('image', file as File)} />
        <p className="font-mono text-xs text-stone-500 font-light flex items-start gap-1">
          <Info className="w-3 h-3 mt-[2px]" />
          For best results, use good lighting and a clear, close-up shot of the lesion.
        </p>
        {errors.image && <p className="text-xs font-mono text-red-400 mt-3"><TriangleAlert className="inline w-3 h-3 mb-1 mr-1" />{errors.image.message}</p>}
      </div>
      <div className="w-full flex flex-col gap-1">
        <h2 className="text-lg lg:text-2xl">Or try it with these example images</h2>
        <div className="w-full flex justify-between gap-1">
          {/*placeholders for example images*/}
          <div className="bg-stone-200 w-full rounded-md aspect-square"></div>
          <div className="bg-stone-200 w-full rounded-md aspect-square"></div>
          <div className="bg-stone-200 w-full rounded-md aspect-square"></div>
          <div className="bg-stone-200 w-full rounded-md aspect-square"></div>
        </div>
      </div>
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