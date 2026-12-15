import About from "@/components/home/About";
import Benefits from "@/components/home/Benefits";
import Courses from "@/components/home/Courses";
import Faq from "@/components/home/Faq";
import Hero from "@/components/home/Hero";
import InterviewCta from "@/components/home/InterviewCta";
import TrackBand from "@/components/home/TrackBand";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrackBand />
      <Benefits />
      <Courses />
      <Faq />
      <InterviewCta />
      <About/>
    </main>
  );
}

