import type { Metadata } from "next";
import { LanguageProvider } from "@/context/LanguageContext";
import { CustomCursor } from "@/components/CustomCursor";
import { Header } from "@/components/Header";
import { CaseStudyView } from "@/components/CaseStudyView";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Motor Comercial — Case study | Philip Kazuhiro",
  description:
    "Estudo de caso / case study: motor de diagnóstico automático da jornada de compra no celular, construído na Pulsense (Node.js, Playwright, SSE).",
};

export default function MotorComercialCasePage() {
  return (
    <LanguageProvider>
      <CustomCursor />
      <Header />
      <main className="relative flex flex-col">
        <CaseStudyView />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
