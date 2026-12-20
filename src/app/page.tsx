import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Journey } from "@/components/sections/Journey";
import { Rewards } from "@/components/sections/Rewards";
import { FaqContact } from "@/components/sections/FaqContact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Journey />
        <Rewards />
        <FaqContact />
      </main>
      <Footer />
    </>
  );
}
