import Link from "next/link";
import type { Dictionary } from "../../i18n/dictionaries";
import type { Locale } from "../../i18n/config";

interface Props {
  dict: Dictionary;
  locale: Locale;
}

export default function Footer({ dict, locale }: Props) {
  const f = dict.footer;
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0A0A0B] border-t border-[#1A1A1D]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* BRAND + CTA */}
          <div className="md:col-span-1 flex flex-col gap-6">
            <div>
              <h3 className="text-[18px] font-semibold text-white">
                Velar Studio
              </h3>
              <p className="mt-3 text-[14px] text-[#8A8A92] leading-relaxed">
                {f.tagline}
              </p>
            </div>

            <Link
              href={`/${locale}/contacts`}
              className="inline-flex items-center justify-center rounded-[12px] px-4 py-3 text-[14px] font-medium text-white bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] hover:shadow-[0_0_25px_rgba(124,92,255,0.35)] transition-all duration-300 hover:scale-[1.03]"
            >
              {f.startProject}
            </Link>
          </div>

          {/* NAVIGATION */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[14px] text-white font-medium">
              {f.navigation}
            </h4>
            <div className="flex flex-col gap-2 text-[14px] text-[#8A8A92]">
              <Link
                className="hover:text-white transition"
                href={`/${locale}`}
              >
                {f.home}
              </Link>
              <Link
                className="hover:text-white transition"
                href={`/${locale}/services`}
              >
                {f.services}
              </Link>
              <Link
                className="hover:text-white transition"
                href={`/${locale}/portfolio`}
              >
                {f.portfolio}
              </Link>
              <Link
                className="hover:text-white transition"
                href={`/${locale}/faq`}
              >
                {f.faq}
              </Link>
              <Link
                className="hover:text-white transition"
                href={`/${locale}/contacts`}
              >
                {f.contact}
              </Link>
            </div>
          </div>

          {/* SERVICES */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[14px] text-white font-medium">
              {f.servicesTitle}
            </h4>
            <div className="flex flex-col gap-2 text-[14px] text-[#8A8A92]">
              <span className="hover:text-white transition cursor-default">
                {f.landingPages}
              </span>
              <span className="hover:text-white transition cursor-default">
                {f.webApps}
              </span>
              <span className="hover:text-white transition cursor-default">
                {f.saas}
              </span>
              <span className="hover:text-white transition cursor-default">
                {f.ecommerce}
              </span>
            </div>
          </div>

          {/* CONTACT */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[14px] text-white font-medium">
              {f.contact}
            </h4>

            <a
              href="mailto:hello@velar.studio"
              className="text-[14px] text-[#CFCFD2] hover:text-white transition"
            >
              hello@velar.studio
            </a>

            <div className="text-[13px] text-[#8A8A92] space-y-1">
              <p>{f.responseTime}</p>
              <p>{f.location}</p>
            </div>
          </div>
        </div>

        {/* bottom line */}
        <div className="mt-16 pt-6 border-t border-[#1A1A1D] flex flex-col md:flex-row justify-between gap-4 text-[12px] text-[#8A8A92]">
          <p>
            © {year} Velar Studio. {f.rights}
          </p>

          <div className="flex gap-6">
            <Link className="hover:text-white transition" href="#">
              {f.privacy}
            </Link>
            <Link className="hover:text-white transition" href="#">
              {f.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
