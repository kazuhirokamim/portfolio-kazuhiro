import type { Metadata } from "next";
import { Poppins, Archivo, Instrument_Serif, Space_Mono, Doto } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { CustomCursor } from "@/components/CustomCursor";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const doto = Doto({
  variable: "--font-doto",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Philip Kazuhiro — Software Developer | Telemetry & Edge SDKs",
  description:
    "Desenvolvedor de Software especializado em telemetria em tempo real, Edge SDKs, normalização semântica de dados e aplicações de alta resiliência.",
  openGraph: {
    title: "Philip Kazuhiro — Software Developer",
    description:
      "Telemetria em tempo real, reconciliação de dados na Edge e aplicações web de alta performance.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${poppins.variable} ${archivo.variable} ${instrument.variable} ${spaceMono.variable} ${doto.variable} scroll-smooth`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var theme = localStorage.getItem('theme');
                if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.dataset.theme = 'dark';
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="relative min-h-screen bg-bg text-ink antialiased selection:bg-accent selection:text-white">
        <LanguageProvider>
          <CustomCursor />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
