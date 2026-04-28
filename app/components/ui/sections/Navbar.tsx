"use client";
import { useState } from "react";
import Link from "next/link";
import { Phone, Clock, MapPin, Menu, X, Search, Moon, Sun } from "lucide-react";

type Language = "UZ" | "RU" | "EN";

type NavbarProps = {
  language: Language;
  onLanguageChange: (language: Language) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
};

type NavTranslations = {
  links: { name: string; href: string }[];
  emergency: string;
  workHour: string;
  workTime: string;
  location: string;
  appointment: string;
};

const navTranslations: Record<Language, NavTranslations> = {
  UZ: {
    links: [
      { name: "Bosh sahifa", href: "#home" },
      { name: "Biz haqimizda", href: "#about" },
      { name: "Xizmatlar", href: "#services" },
      { name: "Shifokorlar", href: "#doctors" },
      { name: "Yangiliklar", href: "#news" },
      { name: "Aloqa", href: "#contact" },
    ],
    emergency: "Telefon",
    workHour: "Ish vaqti",
    workTime: "09:00 - 20:00 Har kuni",
    location: "Joylashuv",
    appointment: "Qabulga yozilish",
  },
  RU: {
    links: [
      { name: "Главная", href: "#home" },
      { name: "О нас", href: "#about" },
      { name: "Услуги", href: "#services" },
      { name: "Врачи", href: "#doctors" },
      { name: "Новости", href: "#news" },
      { name: "Контакты", href: "#contact" },
    ],
    emergency: "Телефон",
    workHour: "Часы работы",
    workTime: "09:00 - 20:00 Каждый день",
    location: "Локация",
    appointment: "Записаться",
  },
  EN: {
    links: [
      { name: "Home", href: "#home" },
      { name: "About us", href: "#about" },
      { name: "Services", href: "#services" },
      { name: "Doctors", href: "#doctors" },
      { name: "News", href: "#news" },
      { name: "Contact", href: "#contact" },
    ],
    emergency: "Emergency",
    workHour: "Work Hour",
    workTime: "09:00 - 20:00 Everyday",
    location: "Location",
    appointment: "Appointment",
  },
};

export default function Navbar({
  language,
  onLanguageChange,
  isDarkMode,
  onToggleDarkMode,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const languages: Language[] = ["UZ", "RU", "EN"];
  const t = navTranslations[language];

  return (
    <header className="w-full relative z-50">
      {/* 1. TOP HEADER (Desktop: Visible, Mobile: Hidden) */}
      <div className={`hidden lg:block py-5 ${isDarkMode ? "bg-[#0F172A]" : "bg-white"}`}>
        <div className="container mx-auto px-6 lg:px-20 flex justify-between items-center">
          <Link href="/" className={`text-4xl font-yeseva tracking-tight ${isDarkMode ? "text-white" : "text-primary"}`}>
            MED<span className="text-secondary text-[#159EEC]">DICAL</span>
          </Link>
          
          <div className="flex items-center gap-10">
            <div className={`flex items-center gap-2 rounded-full px-3 py-1 ${isDarkMode ? "border border-[#334155]" : "border border-[#DDE6F8]"}`}>
              {languages.map((lang) => (
                <button
                  key={lang}
                  className={`text-xs font-semibold ${language === lang ? "text-[#159EEC]" : "text-[#1F2B6C]"}`}
                  type="button"
                  onClick={() => onLanguageChange(lang)}
                >
                  {lang}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onToggleDarkMode}
              className={`rounded-full p-2 transition ${isDarkMode ? "bg-[#1E293B] text-[#BFD2F8]" : "bg-[#EEF4FF] text-[#1F2B6C]"}`}
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            {/* Phone */}
            <div className="flex items-center gap-3">
              <Phone className="text-secondary" size={28} />
              <div>
                <p className={`text-sm font-bold uppercase leading-none mb-1 ${isDarkMode ? "text-slate-200" : "text-primary"}`}>{t.emergency}</p>
                <a href="tel:+998949311616" className="text-secondary font-semibold text-sm text-[#159EEC]">+998 94 931 16 16</a>
              </div>
            </div>
            {/* Work Hours */}
            <div className="flex items-center gap-3">
              <Clock className="text-secondary" size={28} />
              <div>
                <p className={`text-sm font-bold uppercase leading-none mb-1 ${isDarkMode ? "text-slate-200" : "text-primary"}`}>{t.workHour}</p>
                <p className="text-secondary font-semibold text-sm text-[#159EEC]">{t.workTime}</p>
              </div>
            </div>
            {/* Location */}
            <div className="flex items-center gap-3">
              <MapPin className="text-secondary" size={28} />
              <div>
                <p className={`text-sm font-bold uppercase leading-none mb-1 ${isDarkMode ? "text-slate-200" : "text-primary"}`}>{t.location}</p>
                <p className="text-secondary font-semibold text-sm text-[#159EEC]">Samarqand</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION BAR */}
      <nav className={`text-white ${isDarkMode ? "bg-[#020617]" : "bg-[#1F2B6C]"}`}>
        <div className="container mx-auto px-6 lg:px-20">
          <div className="flex justify-between items-center h-16 lg:h-20">
            
            {/* Mobile Logo */}
            <Link href="/" className="lg:hidden text-2xl font-yeseva tracking-tighter">
              MEDDICAL
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-8 ">
              {t.links.map((link) => (
                <Link key={link.name} href={link.href} className="text-lg font-workSans hover:text-secondary transition-colors duration-300">
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-6">
              <button className="hidden lg:block hover:text-secondary transition-transform hover:scale-110">
                <Search size={22} />
              </button>
              
              {/* Appointment Button (Always visible) */}
              <Link href="#contact" className="bg-[#BFD2F8] text-black px-6 py-3 rounded-full hover:bg-[#92abde] transition-all duration-300 shadow-lg">
                {t.appointment}
              </Link>

              {/* Mobile Menu Trigger */}
              <button className="lg:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X size={30} /> : <Menu size={30} />}
              </button>
            </div>
          </div>
        </div>

        {/* 3. MOBILE OVERLAY MENU (Animated) */}
        <div className={`fixed inset-0 bg-primary z-40 lg:hidden transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col items-center justify-center h-full gap-8 text-white">
             <button className="absolute top-6 right-6" onClick={() => setIsOpen(false)}>
                <X size={35} />
             </button>
             <div className="flex items-center gap-3 rounded-full border border-white/30 px-3 py-1">
              {languages.map((lang) => (
                <button
                  key={lang}
                  className={`text-sm font-semibold ${language === lang ? "text-[#BFD2F8]" : "text-white"}`}
                  type="button"
                  onClick={() => onLanguageChange(lang)}
                >
                  {lang}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onToggleDarkMode}
              className="rounded-full bg-white/10 p-2 text-[#BFD2F8]"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
             {t.links.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href} 
                  className="text-2xl font-yeseva"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              {/* Mobile Contacts */}
              <div className="mt-10 text-center space-y-4 border-t border-white/10 pt-10">
                 <p className="flex items-center justify-center gap-2"><Phone size={18}/> +998 94 931 16 16</p>
                 <p className="flex items-center justify-center gap-2"><Clock size={18}/> {t.workTime}</p>
                 <p className="flex items-center justify-center gap-2"><MapPin size={18}/> {t.location}: Samarqand</p>
              </div>
          </div>
        </div>
      </nav>
    </header>
  );
}