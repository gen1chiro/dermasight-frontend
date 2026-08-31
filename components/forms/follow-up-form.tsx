"use client";

import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { followUpQuestions } from "@/lib/data";
import { followUpFormSchema, FollowUpFormValues } from "@/lib/schemas/follow-up";
import { X, ChevronLeft, ChevronRight, Pen, TriangleAlert } from "lucide-react";

type FollowUpFormProps = {
  setShowFollowUpForm: (show: boolean) => void;
}

const defaultValues = followUpQuestions.reduce((acc, question) => ({...acc, [question.name]: ""}), {});

const FollowUpForm = ({ setShowFollowUpForm }: FollowUpFormProps) => {
  const [stepIndex, setStepIndex] = useState(0);
  const {
    control,
    handleSubmit,
    trigger
  } = useForm<FollowUpFormValues>({
    resolver: zodResolver(followUpFormSchema),
    defaultValues: defaultValues
  });

  const step = followUpQuestions[stepIndex];
  const isLastStep = stepIndex === followUpQuestions.length - 1;

  const onSubmit = (data: FollowUpFormValues) => {
    console.log(data);
    // Handle form submission logic here
    setShowFollowUpForm(false);
  }

  const nextStep = async () => {
    const valid = await trigger(step.name);
    if (!valid) return;

    if (!isLastStep) {
      setStepIndex(prevState => prevState + 1);
      return;
    }

    await handleSubmit(onSubmit)();
  }

  const previousStep = () => {
    if (stepIndex > 0) setStepIndex(prevState => prevState - 1);
  }

  const handleClose = () => {
    setShowFollowUpForm(false);
  }

  return (
    <div className="flex flex-col gap-2 w-full bg-white border border-stone-300 shadow-[0_3px_6px_0_rgba(0,0,0,0.10)_inset] rounded-lg text-stone-500 p-2">
      <div className="w-full flex items-start justify-between">
        <h1 className="text-base">{step.question}</h1>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={previousStep}
            disabled={stepIndex === 0}
            className="disabled:opacity-50"
          >
            <ChevronLeft className="w-5 h-5"/>
          </button>
          <p className="text-sm">{stepIndex + 1} of {followUpQuestions.length}</p>
          <button
            type="button"
            onClick={nextStep}
            disabled={stepIndex === followUpQuestions.length - 1}
            className="disabled:opacity-50"
          >
            <ChevronRight className="w-5 h-5"/>
          </button>
          <button
            type="button"
            onClick={handleClose}
          >
            <X className="w-4 h-4"/>
          </button>
        </div>
      </div>
      <Controller
        name={step.name}
        control={control}
        render={({field, fieldState}) => {
          const isOtherValue = !!field.value && !step.options.includes(field.value);

          return (
            <div className="flex flex-col gap-1">
              {
                step.options.map(option => {
                  const selected = field.value === option;
                  return (
                    <label
                      key={option}
                      className={`flex items-center gap-2 px-2 py-1 rounded-md cursor-pointer text-sm transition-colors border ${
                        selected
                          ? "bg-[linear-gradient(180deg,#60A5FA_0%,#366DF8_100%)] border-white/40 text-white"
                          : "bg-stone-50 border-stone-300 text-stone-400 hover:bg-stone-100"
                      }`}
                    >
                      <span
                        className={`w-3 h-3 rounded-full border border-stone-300 shrink-0 ${
                          selected ? "bg-stone-500" : " bg-white"
                        }`}
                      />
                      <input
                        type="radio"
                        className="hidden"
                        checked={selected}
                        onChange={() => {
                          field.onChange(option);
                          setTimeout(nextStep, 400);
                        }}
                      />
                      {option}
                    </label>
                  )
                })
              }

              {
                step.allowOther && (
                  <div
                    className={`flex items-center gap-2 px-2 py-1 rounded-md text-sm cursor-pointer border transition-colors ${
                      isOtherValue
                        ? "bg-[linear-gradient(180deg,#60A5FA_0%,#366DF8_100%)] border-white/40 text-white"
                        : "bg-stone-50 border-stone-300 text-stone-400 hover:bg-stone-100"
                    }`}
                  >
                    <Pen className={`h-4 w-4 shrink-0 ${isOtherValue ? "text-white" : "text-stone-400"}`} />
                    <input
                      type="text"
                      placeholder="Something else"
                      className={`bg-transparent outline-none w-full placeholder-gray-400 ${
                        isOtherValue ? "text-white placeholder-stone-400" : "text-stone-700"
                      }`}
                      value={isOtherValue ? field.value : ""}
                      onChange={(e) => field.onChange(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && e.currentTarget.value.trim()) {
                          e.preventDefault();
                          setTimeout(nextStep, 400);
                        }
                      }}
                    />
                    {isOtherValue && field.value.trim() && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setTimeout(nextStep, 400);
                        }}
                        className="shrink-0 text-xs bg-white/20 hover:bg-white/30 rounded-sm transition-colors"
                      >
                        <ChevronRight className="w-5 h-5"/>
                      </button>
                    )}
                  </div>
                )
              }

              {
                fieldState.error && (
                  <p className="text-xs font-mono text-red-400 mt-2 font-light"><TriangleAlert className="inline w-3 h-3 mb-1 mr-1" />{fieldState.error.message}</p>
                )
              }
            </div>
          )
        }}
      />
    </div>
  );
};

export default FollowUpForm;