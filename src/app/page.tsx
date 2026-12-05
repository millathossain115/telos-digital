import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { ServicesBento } from "@/components/home/ServicesBento";
import { ConversionCtaBanner } from "@/components/shared/ConversionCtaBanner";
import { Footer } from "@/components/layout/Footer";
import { LandingInquiryModal } from "@/components/home/LandingInquiryModal";

const ComparisonMatrix = dynamic(
  () => import("@/components/home/ComparisonMatrix").then((mod) => mod.ComparisonMatrix),
  {
    loading: () => <div className="py-24" />,
  }
);

const ProcessSection = dynamic(
  () => import("@/components/home/ProcessSection").then((mod) => mod.ProcessSection),
  {
    loading: () => <div className="py-24" />,
  }
);

const FaqSection = dynamic(
  () => import("@/components/home/FaqSection").then((mod) => mod.FaqSection),
  {
    loading: () => <div className="py-24" />,
  }
);

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#141312] flex flex-col font-sans selection:bg-amber-200 selection:text-black">
      <Navbar />
      <main className="flex-1">
        <Hero />
        {/* <TechMarquee /> */}
        <ServicesBento />
        <ComparisonMatrix />
        <ProcessSection />
        <FaqSection />
        <ConversionCtaBanner />
      </main>
      <Footer />
      <LandingInquiryModal />
    </div>
  );
}
