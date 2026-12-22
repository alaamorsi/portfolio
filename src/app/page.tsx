"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Nav } from "@/components/layout/Nav";
import { SiteProvider, useSite } from "@/components/layout/SiteProvider";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { ClientProcess } from "@/components/sections/ClientProcess";
import { ClientServices } from "@/components/sections/ClientServices";
import { ClientShowcase } from "@/components/sections/ClientShowcase";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { TechAbout } from "@/components/sections/TechAbout";
import { TechCapabilities } from "@/components/sections/TechCapabilities";
import { TechStack } from "@/components/sections/TechStack";
import { TechWork } from "@/components/sections/TechWork";
import { ViewBridge } from "@/components/sections/ViewBridge";
import { Cursor } from "@/components/ui/Cursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { viewSwap } from "@/lib/motion";

function PortfolioContent() {
  const { view } = useSite();

  return (
    <>
      <ScrollProgress />
      <div id="site">
        <Nav />
        <main>
          <Hero />
          <AnimatePresence mode="wait">
            {view === "client" ? (
              <motion.div
                key="client-sections"
                variants={viewSwap}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <ClientShowcase />
                <ClientServices />
                <ClientProcess />
              </motion.div>
            ) : (
              <motion.div
                key="technical-sections"
                variants={viewSwap}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <TechWork />
                <TechCapabilities />
                <TechStack />
                <TechAbout />
              </motion.div>
            )}
          </AnimatePresence>
          <ViewBridge />
        </main>
        <Contact />
      </div>
      <CaseStudy />
      <Cursor />
    </>
  );
}

export default function Page() {
  return (
    <SiteProvider>
      <PortfolioContent />
    </SiteProvider>
  );
}
