"use client";

type Language = "UZ" | "RU" | "EN";

type FooterProps = {
  language: Language;
};

const footerTranslations: Record<Language, { location: string }> = {
  UZ: { location: "Joylashuv" },
  RU: { location: "Локация" },
  EN: { location: "Location" },
};

export default function Footer({ language }: FooterProps) {
  const t = footerTranslations[language];

  return (
    <footer className="bg-[#1F2B6C] text-white px-6 lg:px-20 py-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <p className="font-yeseva text-2xl">MEDDICAL</p>
        <div className="text-sm space-y-1">
          <p>{t.location}: Samarqand</p>
          <a href="tel:+998949311616" className="text-[#BFD2F8]">
            +998 94 931 16 16
          </a>
        </div>
      </div>
    </footer>
  );
}
