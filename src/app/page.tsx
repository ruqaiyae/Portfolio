import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Hero } from "@/components/Hero";
import { Recommendations } from "@/components/Recommendations";
import { Skills } from "@/components/Skills";

/*
  The home page layout:

  Big screens (1024px+)            Phones and tablets (one column)
  ┌──────────── Hero ───────────┐  Hero
  │ About          │ Projects   │  About
  │ Experience     │ Skills     │  Projects
  │ Recommendations│            │  Experience
  └──────────── Contact ────────┘  Skills
                                   Recommendations
                                   Contact

  How it works: on small screens the two column boxes use `contents`,
  which makes the boxes themselves disappear, so all five sections line up
  in one list and the `order-*` classes set their order. From 1024px
  (`lg:`) the column boxes come back as two side-by-side columns.
*/
export default function Home() {
  const column = "contents lg:flex lg:flex-col lg:gap-20";

  return (
    <>
      <Hero />

      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-16 px-6 py-10 md:gap-20 md:py-20 lg:grid lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start lg:gap-x-16">
        {/* Left column */}
        <div className={column}>
          <div className="order-1">
            <About />
          </div>
          <div className="order-3">
            <Experience />
          </div>
          <div className="order-5">
            <Recommendations />
          </div>
        </div>

        {/* Right column */}
        <div className={column}>
          <div className="order-2">
            <FeaturedProjects />
          </div>
          <div className="order-4">
            <Skills />
          </div>
        </div>
      </div>

      <Contact />
    </>
  );
}
