import type { ReactNode } from "react";
import Header from "../components/sections/Header";
import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import About from "../components/sections/About";
import Projects from "../components/sections/Projects";
import WhyChoose from "../components/sections/WhyChoose";
import Testimonials from "../components/sections/Testimonials";
import Contact from "../components/sections/Contact";
import Footer from "../components/sections/Footer";
import BackToTop from "../components/ui/BackToTop";
import { common, pages, sections } from "../components/types";

const sectionMap: Record<string, ReactNode> = {
  Hero: <Hero data={sections.hero} />,
  Services: <Services data={sections.services} />,
  About: <About data={sections.about} />,
  Projects: <Projects data={sections.projects} />,
  WhyChoose: <WhyChoose data={sections.why} />,
  Testimonials: <Testimonials data={sections.testimonials} />,
  Contact: <Contact data={sections.contact} />,
};

export const metadata = {
  title: pages.home.metadata.title,
  description: pages.home.metadata.description,
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1c1c1c]">
      <Header data={common.Header} />
      <main className="flex-1">
        {pages.home.components.map((block) => (
          <div key={block.key}>{sectionMap[block.component]}</div>
        ))}
      </main>
      <Footer data={common.Footer} />
      <BackToTop data={common.BackToTop} />
    </div>
  );
}
