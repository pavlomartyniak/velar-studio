import { FiPlus } from "react-icons/fi";
import clsx from "clsx";

type Props = {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
};

export default function FAQItem({ question, answer, isOpen, onClick }: Props) {
  return (
    <div
      className={clsx(
        "rounded-[16px] border transition-all duration-300",
        "bg-[#111113] border-[#1A1A1D]",
        "hover:border-[#2A2A2E] hover:-translate-y-[2px]",
        isOpen &&
          "bg-[#151518] border-[#2A2A2E] shadow-[0_0_20px_rgba(124,92,255,0.08)]",
      )}
    >
      {/* HEADER */}
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between text-left px-6 py-5 focus:outline-none"
        aria-expanded={isOpen}
      >
        <span className="text-[16px] md:text-[18px] font-semibold text-white">
          {question}
        </span>

        {/* ICON */}
        <FiPlus
          size={20}
          className={clsx(
            "text-[#CFCFD2] transition-transform duration-300",
            isOpen && "rotate-45",
          )}
        />
      </button>

      {/* CONTENT */}
      <div
        className={clsx(
          "grid transition-all duration-300",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-[15px] md:text-[16px] text-[#CFCFD2] leading-relaxed">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}
