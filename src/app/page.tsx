import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Hero } from "@/components/Hero";
import { Recommendations } from "@/components/Recommendations";
import { Skills } from "@/components/Skills";

// The home page: one column of sections, in this order.
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <FeaturedProjects />
      <Experience />
      <Skills />
      <Recommendations />
      <Contact />
    </>
  );
}
