import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#0B0B0C] overflow-hidden px-6">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-r from-[#7C5CFF]/20 to-[#00D1FF]/20 blur-[140px] animate-pulse" />
      </div>

      <div className="relative text-center max-w-[600px]">
        {/* 404 */}
        <h1 className="text-[140px] md:text-[180px] font-bold text-white/5 tracking-tight animate-float">
          404
        </h1>

        <h2 className="text-[28px] md:text-[32px] font-semibold text-white mt-[-40px]">
          This page could not be found.
        </h2>

        <p className="mt-4 text-[16px] md:text-[18px] text-[#CFCFD2] max-w-[480px] mx-auto">
          Something went wrong or the link doesn’t exist.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 rounded-[12px] text-white font-semibold bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(124,92,255,0.3)] active:scale-[0.97]"
          >
            Go Home
          </Link>

          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center px-6 py-3 rounded-[12px] border border-[#2A2A2E] text-white font-semibold hover:bg-[#111113] transition-all duration-200"
          >
            View Work
          </Link>
        </div>
      </div>
    </div>
  );
}
