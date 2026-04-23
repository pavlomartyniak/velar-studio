import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="text-[22px] font-bold tracking-[-0.02em] text-white transition-all duration-300 hover:bg-gradient-to-r hover:from-[#7C5CFF] hover:to-[#00D1FF] hover:bg-clip-text hover:text-transparent"
    >
      Velar
    </Link>
  );
}
