import Benefits from "@/components/home/Benefits";
import Courses from "@/components/home/Courses";
import Faq from "@/components/home/Faq";
import Hero from "@/components/home/Hero";
import TrackBand from "@/components/home/TrackBand";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrackBand />
      <Benefits />
      <Courses />
      <Faq />
    </main>
  );
}

