import type { Metadata } from "next";
import { HomeLd } from "@/components/JsonLd";
import Motion from "@/components/Motion";
import ProcessDial from "@/components/ProcessDial";
import Seam from "@/components/Seam";
import VelocityBand from "@/components/VelocityBand";
import Capabilities from "@/components/sections/Capabilities";
import Comparison from "@/components/sections/Comparison";
import EcommerceSuite from "@/components/sections/EcommerceSuite";
import Faq from "@/components/sections/Faq";
import GlobalReadiness from "@/components/sections/GlobalReadiness";
import Hero from "@/components/sections/Hero";
import OnboardingWizard from "@/components/sections/OnboardingWizard";
import Partners from "@/components/sections/Partners";
import PhoneTest from "@/components/sections/PhoneTest";
import Pricing from "@/components/sections/Pricing";
import SelectedWork from "@/components/sections/SelectedWork";
import TeamTrust from "@/components/sections/TeamTrust";
import TrustBar from "@/components/sections/TrustBar";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <HomeLd />
      <main id="top">
        <Hero />
        <EcommerceSuite phoneTest={<PhoneTest />} />
        <GlobalReadiness />
        <Capabilities />
        <VelocityBand />
        <ProcessDial />
        <div className="seam-wrap"><Seam dark="top" /></div>
        <SelectedWork />
        <Partners />
        <Comparison />
        <Pricing />
        <OnboardingWizard />
        <TrustBar />
        <TeamTrust />
        <Faq />
      </main>
      <Motion />
    </>
  );
}
