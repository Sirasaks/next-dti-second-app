import type { Metadata } from "next";
//import { Prompt as PromptFont } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";


//const prompt = PromptFont({
//  weight: ["100", "200", "300", "400", "500", "600", "700"],
//  subsets: ["latin", "thai"],
//});

const FcMinimal = localFont({
  src: "./fonts/FcMinimal.ttf",
})


export const metadata: Metadata = {
  title: "DTI WOW WOW WOW ",
  description: "เว็บขายกาแฟออนไลน์ ส่งทุกที่ ทุกเวลา 24 ชั่วโมง",
  keywords: ["DTI", "WOW WOW WOW", "กาแฟ", "ออนไลน์", "ส่งฟรี"],
  icons: {
    icon: [
      {
        url: "next.svg",
        type: "image/svg+xml",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={FcMinimal.className}>
      <body>
        {children}
      </body>
    </html>
  );
}
