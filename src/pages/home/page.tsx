import HeroSection from "./components/HeroSection";
import SelectedWorks from "./components/SelectedWorks";
import Testimonials from "./components/Testimonials";
import ExperienceSection from "./components/ExperienceSection";
import StatsSection from "./components/StatsSection";
import MiniAbout from "./components/MiniAbout";

export default function Home() {
  return (
    <>
      <HeroSection />
      <SelectedWorks />
      <Testimonials />
      <ExperienceSection />
      <StatsSection />
      <MiniAbout />
    </>
  );
}
