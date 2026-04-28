"use client";

import { useEffect, useState } from "react";
import Navbar from "./components/ui/sections/Navbar";
import Hero from "./components/ui/sections/Hero";
import Footer from "./components/ui/sections/Footer";

type Language = "UZ" | "RU" | "EN";

const pageTranslations: Record<
  Language,
  {
    about: { title: string; description: string };
    services: { title: string; description: string };
    doctors: { title: string; description: string };
    news: { title: string; description: string };
    contact: { title: string; location: string };
  }
> = {
  UZ: {
    about: {
      title: "Biz haqimizda",
      description: "Biz zamonaviy diagnostika va professional tibbiy xizmatlarni taqdim etamiz.",
    },
    services: {
      title: "Xizmatlar",
      description: "Terapiya, laboratoriya tekshiruvlari, kardiologiya va tezkor konsultatsiyalar mavjud.",
    },
    doctors: {
      title: "Shifokorlar",
      description: "Tajribali shifokorlarimiz har bir bemor uchun individual yondashuv bilan ishlaydi.",
    },
    news: {
      title: "Yangiliklar",
      description: "Klinikadagi yangiliklar, sog'lom turmush bo'yicha tavsiyalar va foydali ma'lumotlar.",
    },
    contact: {
      title: "Aloqa",
      location: "Joylashuv",
    },
  },
  RU: {
    about: {
      title: "О нас",
      description: "Мы предоставляем современную диагностику и профессиональные медицинские услуги.",
    },
    services: {
      title: "Услуги",
      description: "Терапия, лабораторные исследования, кардиология и быстрые консультации.",
    },
    doctors: {
      title: "Врачи",
      description: "Наши опытные врачи работают с индивидуальным подходом к каждому пациенту.",
    },
    news: {
      title: "Новости",
      description: "Новости клиники, советы по здоровому образу жизни и полезная информация.",
    },
    contact: {
      title: "Контакты",
      location: "Локация",
    },
  },
  EN: {
    about: {
      title: "About us",
      description: "We provide modern diagnostics and professional medical services.",
    },
    services: {
      title: "Services",
      description: "Therapy, laboratory tests, cardiology, and fast consultations are available.",
    },
    doctors: {
      title: "Doctors",
      description: "Our experienced doctors work with an individual approach for each patient.",
    },
    news: {
      title: "News",
      description: "Clinic updates, healthy lifestyle tips, and useful information.",
    },
    contact: {
      title: "Contact",
      location: "Location",
    },
  },
};

export default function Home() {
  const [language, setLanguage] = useState<Language>("UZ");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const t = pageTranslations[language];

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme");
    const dark = storedTheme === "dark";
    setIsDarkMode(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      window.localStorage.setItem("theme", next ? "dark" : "light");
      document.documentElement.classList.toggle("dark", next);
      return next;
    });
  };

  return (
    <div id="home" className={isDarkMode ? "bg-[#020617]" : "bg-white"}>
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
      />
      <Hero language={language} isDarkMode={isDarkMode} />
      <section id="about" className={`px-6 lg:px-20 py-16 ${isDarkMode ? "bg-[#0F172A]" : "bg-white"}`}>
        <h2 className={`text-3xl lg:text-4xl font-yeseva mb-4 ${isDarkMode ? "text-white" : "text-[#1F2B6C]"}`}>{t.about.title}</h2>
        <p className={`max-w-3xl ${isDarkMode ? "text-slate-300" : "text-[#6B7280]"}`}>
          {t.about.description}
        </p>
      </section>

      <section id="services" className={`px-6 lg:px-20 py-16 ${isDarkMode ? "bg-[#111827]" : "bg-[#F8FBFF]"}`}>
        <h2 className={`text-3xl lg:text-4xl font-yeseva mb-4 ${isDarkMode ? "text-white" : "text-[#1F2B6C]"}`}>{t.services.title}</h2>
        <p className={`max-w-3xl ${isDarkMode ? "text-slate-300" : "text-[#6B7280]"}`}>
          {t.services.description}
        </p>
      </section>

      <section id="doctors" className={`px-6 lg:px-20 py-16 ${isDarkMode ? "bg-[#0F172A]" : "bg-white"}`}>
        <h2 className={`text-3xl lg:text-4xl font-yeseva mb-4 ${isDarkMode ? "text-white" : "text-[#1F2B6C]"}`}>{t.doctors.title}</h2>
        <p className={`max-w-3xl ${isDarkMode ? "text-slate-300" : "text-[#6B7280]"}`}>
          {t.doctors.description}
        </p>
      </section>

      <section id="news" className={`px-6 lg:px-20 py-16 ${isDarkMode ? "bg-[#111827]" : "bg-[#F8FBFF]"}`}>
        <h2 className={`text-3xl lg:text-4xl font-yeseva mb-4 ${isDarkMode ? "text-white" : "text-[#1F2B6C]"}`}>{t.news.title}</h2>
        <p className={`max-w-3xl ${isDarkMode ? "text-slate-300" : "text-[#6B7280]"}`}>
          {t.news.description}
        </p>
      </section>

      <section id="contact" className={`px-6 lg:px-20 py-16 ${isDarkMode ? "bg-[#0F172A]" : "bg-white"}`}>
        <h2 className={`text-3xl lg:text-4xl font-yeseva mb-4 ${isDarkMode ? "text-white" : "text-[#1F2B6C]"}`}>{t.contact.title}</h2>
        <p className={`max-w-3xl mb-2 ${isDarkMode ? "text-slate-300" : "text-[#6B7280]"}`}>{t.contact.location}: Samarqand</p>
        <a href="tel:+998949311616" className="text-[#159EEC] font-semibold">
          +998 94 931 16 16
        </a>
      </section>
      <Footer language={language} />
    </div>
  );
}
