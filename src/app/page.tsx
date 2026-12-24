import AboutSection from "@/components/home/AboutSection";
import { ExploreProducts } from "@/components/home/ExploreProducts";
import FAQSection from "@/components/home/FAQSection";
import { Hero } from "@/components/home/Hero";

export default function Home() {
  return (
    <main>
      <Hero />
      <ExploreProducts />
         <AboutSection/>
      <FAQSection />
    </main>
  );
}
