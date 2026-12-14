
"use client";

import { useState } from "react";

import Hero from "@/components/home/Hero";
import Purpose from "@/components/home/Purpose";
import ImpactStats from "@/components/home/ImpactStats";
import Programs, { servicesData } from "@/components/home/Programs";
import Ecosystem from "@/components/home/Ecosystem";
import Network from "@/components/home/Network";
import FinalCTA from "@/components/home/FinalCTA";
import ServiceModal from "@/components/ServiceModal";
import EventsPreview from "@/components/home/EventsPreview";
import ScrollProgress from "@/components/home/ScrollProgress";

export default function Home() {
  const [selectedServiceIndex, setSelectedServiceIndex] =
    useState<number | null>(null);

  const selectedService =
    selectedServiceIndex !== null
      ? servicesData[selectedServiceIndex]
      : null;

  return (
    <>
      <main
        id="main-content"
        className="page-container relative bg-grid topographic-bg"
      >
        <div id="hero" className="scroll-mt-24">
          <Hero />
        </div>

        <div id="purpose" className="scroll-mt-24">
          <Purpose />
        </div>

        <div id="programs" className="scroll-mt-24">
          <Programs
            onSelectService={(index) => setSelectedServiceIndex(index)}
          />
        </div>

        <div id="impact" className="scroll-mt-24">
          <ImpactStats />
        </div>

        <div id="events" className="scroll-mt-24">
          <EventsPreview />
        </div>

        <div id="ecosystem" className="scroll-mt-24">
          <Ecosystem />
        </div>

        <div id="network" className="scroll-mt-24">
          <Network />
        </div>

        <div id="contact" className="scroll-mt-24">
          <FinalCTA />
        </div>
      </main>

      <ScrollProgress />

      {selectedService && (
        <ServiceModal
          isOpen={selectedServiceIndex !== null}
          onClose={() => setSelectedServiceIndex(null)}
          service={selectedService}
        />
      )}
    </>
  );
}
