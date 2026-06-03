import { Navbar } from "@/components/navbar";
import { WPCHero } from "@/components/wpc-hero";
import { LogoBar } from "@/components/sections/logo-bar";
import { BentoGrid } from "@/components/sections/bento-grid";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { Pricing } from "@/components/sections/pricing";
import { FAQ } from "@/components/sections/faq";
import { CTAFooter } from "@/components/sections/cta-footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <WPCHero />
      <LogoBar />
      <BentoGrid />
      <Services />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTAFooter />
    </main>
  );
}
