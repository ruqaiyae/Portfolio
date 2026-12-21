import { About } from "@/components/About";
import { Hero } from "@/components/Hero";

// The home page: each section is its own component, stacked top to bottom.
export default function Home() {
  return (
    <>
      <Hero />
      <About />
    </>
  );
}
