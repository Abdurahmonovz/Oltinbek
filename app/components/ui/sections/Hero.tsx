// src/components/sections/Hero.tsx
"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Stethoscope, HeartPulse, Pill, Syringe } from "lucide-react"; // Tibbiy ikonkalar

type Language = "UZ" | "RU" | "EN";

type HeroProps = {
  language: Language;
  isDarkMode: boolean;
};

const heroTranslations: Record<Language, { subtitle: string; title: string; button: string }> = {
  UZ: {
    subtitle: "Hayot uchun g'amxo'rlik",
    title: "Tibbiyot mukammalligida yetakchilik qilamiz",
    button: "Xizmatlarimiz",
  },
  RU: {
    subtitle: "Забота о жизни",
    title: "Лидируем в медицинском совершенстве",
    button: "Наши услуги",
  },
  EN: {
    subtitle: "Caring for Life",
    title: "Leading the Way in Medical Excellence",
    button: "Our Services",
  },
};

export default function Hero({ language, isDarkMode }: HeroProps) {
  const t = heroTranslations[language];
  // Matnlar uchun animatsiya variantlari
  const textVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  // Ikonkalar uchun suzish animatsiyasi
  const iconVariants = {
    animate: (i: number) => ({
      y: [0, -15, 0], // Yuqoriga-pastga suzish
      rotate: [0, i % 2 === 0 ? 10 : -10, 0], // Biroz aylanish
      transition: {
        duration: 4 + i, // Har bir ikonka har xil tezlikda
        repeat: Infinity,
        ease: "easeInOut",
      },
    }),
  };

  const medicalIcons = [
    { Icon: Stethoscope, className: "top-20 left-10 text-secondary/30", size: 40 },
    { Icon: HeartPulse, className: "bottom-40 left-1/4 text-primary/20", size: 50 },
    { Icon: Pill, className: "top-1/3 right-10 text-secondary/40", size: 35 },
    { Icon: Syringe, className: "bottom-20 right-1/4 text-primary/30", size: 45 },
  ];

  return (
    <section className={`relative overflow-hidden min-h-[650px] lg:min-h-[850px] flex items-center ${isDarkMode ? "bg-[#0B1120]" : "bg-[#FBFBFB]"}`}>
      
      {/* 1. ORQA FON DEKORATSIYASI */}
      {/* Katta xira aylanalar (Figma effekti) */}
      <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] lg:w-[700px] lg:h-[700px] bg-accent/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[300px] h-[300px] bg-secondary/10 rounded-full blur-[100px] -z-10" />

      {/* 2. "OTILIB TURGAN" TIBBIY IKONKALAR */}
      {medicalIcons.map(({ Icon, className, size }, i) => (
        <motion.div
          key={i}
          className={`absolute ${className} hidden md:block -z-5`}
          custom={i}
          animate="animate"
          variants={iconVariants}
        >
          <Icon size={size} strokeWidth={1.5} />
        </motion.div>
      ))}

      <div className="container mx-auto px-6 lg:px-20 relative z-10 py-16 lg:py-0">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          
          {/* 3. CHAP TOMON - MATN KISMI (Animatsiyali) */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="w-full lg:w-1/2 text-center lg:text-left mb-16 lg:mb-0"
          >
            <motion.h4 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-secondary font-bold tracking-[0.25em] uppercase text-sm lg:text-base mb-5 font-workSans"
            >
              {t.subtitle}
            </motion.h4>
            <h1 className={`font-yeseva text-5xl lg:text-7xl xl:text-8xl leading-[1.1] mb-12 ${isDarkMode ? "text-white" : "text-primary"}`}>
              {t.title}
            </h1>
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: "#1A2351", boxShadow: "0px 10px 20px rgba(31, 43, 108, 0.2)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-white px-12 py-5 rounded-full font-bold uppercase transition-all duration-300 text-sm tracking-wider shadow-md"
            >
              {t.button}
            </motion.button>
          </motion.div>

          {/* 4. O'NG TOMON - SHIFOKOR RASMI (PNG bo'lishi shart!) */}
          <motion.div 
            initial={{ opacity: 0, y: 100 }} // Pastdan chiqish effekti
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-1/2 relative flex justify-center lg:justify-end items-end h-full"
          >
            {/* Rasm orqasidagi ko'k glev (Yorug'lik) */}
            <div className="absolute bottom-10 right-10 w-[250px] h-[250px] lg:w-[500px] lg:h-[500px] bg-secondary/15 rounded-full blur-[80px] -z-10" />
            
            {/* Rasm konteyneri - o'lchamlar Figma'dan olindi */}
            <div className="relative w-[320px] h-[380px] md:w-[420px] md:h-[480px] lg:w-[580px] lg:h-[680px] xl:w-[650px] xl:h-[780px]">
              <Image
                src="/images/2026-04-10 13.06.25.jpg" // O'sha PNG rasm
                alt="Meddical Leading Doctor"
                fill
                priority
                className="object-contain object-bottom drop-shadow-[-10px_10px_20px_rgba(0,0,0,0.1)]" // Rasmiyga yengil soya
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}