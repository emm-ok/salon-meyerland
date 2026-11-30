
import type { Metadata } from "next";

import { HeroSection } from "@/components/home/hero";
import { IntroductionSection } from "@/components/home/introduction";
import { ServicesSection } from "@/components/home/services";
import { AboutSection } from "@/components/home/about";
import { BarbersSection } from "@/components/home/barbers";
import { GallerySection } from "@/components/home/gallery";
import { TestimonialsSection } from "@/components/home/testimonials";
import { VisitSection } from "@/components/home/visit-section";
import { FinalCtaSection } from "@/components/home/final-cta";

export const metadata: Metadata = {
  title: "Premium Barbering & Grooming in Houston",
  description:
    "Discover The Upper Hand Salon in Houston, Texas. Explore premium haircuts, beard grooming, and personalized barbering services.",
};

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <IntroductionSection />
      <ServicesSection />
      <AboutSection />
      <BarbersSection />
      <GallerySection />
      <TestimonialsSection />
      <VisitSection />
      <FinalCtaSection />
    </main>
  );
}
