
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

export default function Home() {
  const [selectedServiceIndex, setSelectedServiceIndex] =
    useState<number | null>(null);

  const selectedService =
    selectedServiceIndex !== null
      ? servicesData[selectedServiceIndex]
      : null;

  return (
    <>
      <main id="main-content" className="page-container relative bg-grid">
        <Hero />

        <Purpose />

        <Programs
          onSelectService={(index) => setSelectedServiceIndex(index)}
        />

        <ImpactStats />

        <EventsPreview />

        <Ecosystem />

        <Network />

        <FinalCTA />
      </main>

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
