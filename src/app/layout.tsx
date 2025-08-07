import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jesben Sevillano - Senior Cloud & Platform Engineer",
  description: "Especializado en diseño e implementación de soluciones escalables, resilientes y seguras en entornos multicloud. AWS Certified Solutions Architect Professional.",
  keywords: ["Cloud Engineer", "AWS", "DevOps", "SRE", "Platform Engineering", "Jesben Sevillano"],
  authors: [{ name: "Jesben Sevillano" }],
  openGraph: {
    title: "Jesben Sevillano - Senior Cloud & Platform Engineer",
    description: "Especializado en arquitectura cloud, DevOps y SRE con certificaciones AWS",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
