import GradualBlur from '../components/GradualBlur'; 
import HeroSection from '../components/HeroSection'; 
import Navbar from '../components/Navbar';
import { demoItems, techLogos } from "../data/timeline" 
import AboutSection from '../components/AboutSection';
import FlowingMenu from '../components/FlowingMenu';
import UpdateSection from '../components/UpdateSection';
import Footer from '../components/Footer';
import FAQSection from '../components/FAQSection';
import LogoLoop from '../components/LogoLoop';

export default function Home() {
  return (
    <main className="relative bg-neutral-950">
      {/* 🔥 Content Oberlay */}
     
       <Navbar />
       <HeroSection />
       <AboutSection />
       <LogoLoop
        logos={techLogos}
        speed={100}
        direction="left"
        logoHeight={60}
        gap={60}
        hoverSpeed={0}
        scaleOnHover
        fadeOut
        className="overflow-hidden"
        fadeOutColor="#0a0a0a"
        ariaLabel="Technology partners"
      />
       <FlowingMenu 
          items={demoItems}
          speed={15}
          textColor="#ffffff"
          bgColor="bg-neutral-950"
          marqueeBgColor="#ffffff"
          marqueeTextColor="#060010"
          borderColor="#ffffff"
        />
        <UpdateSection />
        <FAQSection />
        <Footer />

      <div className="fixed bottom-0 left-0 w-full z-50 pointer-events-none">
        <GradualBlur
          target="parent"
          position="bottom"
          height="7rem"
          strength={2}
          divCount={5}
          curve="bezier"
          exponential
          opacity={1}
        />
      </div>

    </main>
  );
}