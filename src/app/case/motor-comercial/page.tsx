import type { Metadata } from "next";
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
    <>
      <Header />
      <main className="relative flex flex-col">
        <CaseStudyView />
      </main>
      <Footer />
    </>
  );
}
