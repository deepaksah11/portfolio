import type { Metadata, Viewport } from "next";
import { Orbitron, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "DEEPAK SAH // Java Backend Developer & Full-Stack Engineer",
  description: "Portfolio of Deepak Sah - Java Backend Developer specializing in Core Java, Spring Boot, Microservices, Spring Security (JWT/OAuth2), REST APIs, MySQL, and MERN stack.",
  keywords: ["Deepak Sah", "Java Developer", "Spring Boot", "Microservices", "Spring Security", "React", "Node.js", "MySQL", "BCA"],
  authors: [{ name: "Deepak Sah" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${orbitron.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable}`}
    >
      <body className="bg-[#030712] text-slate-100 font-sans selection:bg-[#00f0ff] selection:text-[#030712] overflow-x-hidden min-h-screen relative antialiased">
        {children}
      </body>
    </html>
  );
}
