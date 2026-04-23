"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

type FormData = {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
};

interface Props {
  dict: {
    title: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    projectTypePlaceholder: string;
    budgetPlaceholder: string;
    messagePlaceholder: string;
    submit: string;
    submitting: string;
    success: string;
    projectTypes: { saas: string; ecommerce: string; landingPage: string; webApp: string };
    budgets: { tier1: string; tier2: string; tier3: string; tier4: string };
  };
}

export default function ContactForm({ dict }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<FormData>();

  const [success, setSuccess] = useState(false);

  const onSubmit = async (data: FormData) => {
    console.log("data", data);
    setSuccess(true);
    reset();
  };

  return (
    <div className="bg-[#111113] border border-[#1A1A1D] rounded-[24px] p-6 md:p-10">
      <h2 className="text-white text-[28px] font-semibold mb-6">
        {dict.title}
      </h2>

      {success ? (
        <div className="text-[#CFCFD2]">{dict.success}</div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input
            {...register("name")}
            placeholder={dict.namePlaceholder}
            className="w-full bg-[#0F0F10] border border-[#1A1A1D] rounded-[12px] px-4 py-3 text-white placeholder-[#8A8A92] outline-none focus:border-[#7C5CFF] transition"
          />

          <input
            {...register("email")}
            placeholder={dict.emailPlaceholder}
            type="email"
            className="w-full bg-[#0F0F10] border border-[#1A1A1D] rounded-[12px] px-4 py-3 text-white placeholder-[#8A8A92] outline-none focus:border-[#7C5CFF] transition"
          />

          <select
            {...register("projectType")}
            className="w-full bg-[#0F0F10] border border-[#1A1A1D] rounded-[12px] px-4 py-3 text-white"
          >
            <option value="">{dict.projectTypePlaceholder}</option>
            <option value="saas">{dict.projectTypes.saas}</option>
            <option value="ecommerce">{dict.projectTypes.ecommerce}</option>
            <option value="landingPage">{dict.projectTypes.landingPage}</option>
            <option value="webApp">{dict.projectTypes.webApp}</option>
          </select>

          <select
            {...register("budget")}
            className="w-full bg-[#0F0F10] border border-[#1A1A1D] rounded-[12px] px-4 py-3 text-white"
          >
            <option value="">{dict.budgetPlaceholder}</option>
            <option value="tier1">{dict.budgets.tier1}</option>
            <option value="tier2">{dict.budgets.tier2}</option>
            <option value="tier3">{dict.budgets.tier3}</option>
            <option value="tier4">{dict.budgets.tier4}</option>
          </select>

          <textarea
            {...register("message")}
            placeholder={dict.messagePlaceholder}
            rows={5}
            className="w-full bg-[#0F0F10] border border-[#1A1A1D] rounded-[12px] px-4 py-3 text-white placeholder-[#8A8A92] outline-none focus:border-[#7C5CFF] transition"
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-2 bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] text-white font-medium py-4 rounded-[12px] hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(124,92,255,0.4)] transition"
          >
            {isSubmitting ? dict.submitting : dict.submit}
          </button>
        </form>
      )}
    </div>
  );
}
