import { Suspense } from "react";
import AboutSection from "@/components/home/AboutSection";
import { ExploreProducts } from "@/components/home/ExploreProducts";
import FAQSection from "@/components/home/FAQSection";
import { Hero } from "@/components/home/Hero";
import { OAuthReturnHandler } from "@/components/auth/OAuthReturnHandler";

export default function Home() {
  return (
    <main>
      <Suspense fallback={null}>
        <OAuthReturnHandler />
      </Suspense>
      <Hero />
      <ExploreProducts />
         <AboutSection/>
      <FAQSection />
    </main>
  );
}
