// src/app/layout.tsx
import { Yeseva_One, Work_Sans } from "next/font/google";
import "./globals.css";

const yeseva = Yeseva_One({ 
  weight: "400", 
  subsets: ["latin"], 
  variable: "--font-yeseva" 
});

const workSans = Work_Sans({ 
  subsets: ["latin"], 
  variable: "--font-work-sans" 
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className={`${yeseva.variable} ${workSans.variable}`}>
      <body className="font-workSans text-textGrey">
        {/* Navbar bu yerda bo'ladi */}
        <main>{children}</main>
        {/* Footer bu yerda bo'ladi */}
      </body>
    </html>
  );
}