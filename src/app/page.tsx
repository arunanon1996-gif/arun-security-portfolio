import Hero from "@/components/hero/Hero";
import CareerJourney from "@/components/timeline/CareerJourney";
import FeaturedProjects from "@/components/projects/FeaturedProjects";
import AchievementsWall from "@/components/achievements/AchievementsWall";
import ContactCTA from "@/components/contact/ContactCTA";
import Footer from "@/components/contact/Footer";
import Navbar from "@/components/navigation/Navbar";
import ExecutiveSummary from "@/components/executive/ExecutiveSummary";

export default function Home() {
  return (
   <>
  <Navbar />

  <Hero />

  <ExecutiveSummary />

  <CareerJourney />

  <FeaturedProjects />

  <AchievementsWall />

  <ContactCTA />

  <Footer />
</>
  );
}