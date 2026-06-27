import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Works from "@/components/sections/Works";
import Brands from "@/components/sections/Brands";
import Toolkit from "@/components/sections/Toolkit";
import WhyMe from "@/components/sections/WhyMe";
import CTA from "@/components/sections/CTA";
import Resume from "@/components/sections/Resume";
import Contact from "@/components/sections/Contact";
import LoadingScreen from "@/components/ui/LoadingScreen";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Works />
        <Brands />
        <Toolkit />
        <WhyMe />
        <CTA />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
