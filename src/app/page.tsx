import { Nav } from "@/components/layout/Nav";
import { Preloader } from "@/components/layout/Preloader";
import { SiteProvider } from "@/components/layout/SiteProvider";
import { About } from "@/components/sections/About";
import { Capabilities } from "@/components/sections/Capabilities";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Showreel } from "@/components/sections/Showreel";
import { Works } from "@/components/sections/Works";
import { Cursor } from "@/components/ui/Cursor";
import { Grain } from "@/components/ui/Grain";

export default function Page() {
  return (
    <SiteProvider>
      <Preloader />
      <div id="site">
        <Nav />
        <main>
          <Hero />
          <Showreel />
          <Works />
          <Capabilities />
          <About />
        </main>
        <Contact />
      </div>
      <CaseStudy />
      <Cursor />
      <Grain />
    </SiteProvider>
  );
}
