import Hero from "../components/Hero/Hero";
import TrustBar from "../components/TrustBar/TrustBar";
import HowItWorks from "../components/HowItWorks/HowItWorks";
import Services from "../components/Services/Services";
import Pricing from "../components/Pricing/Pricing";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import BeforeAfter from "../components/BeforeAfter/BeforeAfter";
import Reviews from "../components/Reviews/Reviews";
import About from "../components/About/About";
import FAQ from "../components/FAQ/FAQ";
import FinalCTA from "../components/FinalCTA/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <HowItWorks />
      <Services />
      <Pricing />
      <WhyChooseUs />
      <BeforeAfter />
      <Reviews />
      <About />
      <FAQ />
      <FinalCTA />
    </>
  );
}
