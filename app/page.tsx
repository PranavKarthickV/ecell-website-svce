
"use client"

import { useState } from "react"

import Hero from "@/components/home/Hero"
import Purpose from "@/components/home/Purpose"
import ImpactStats from "@/components/home/ImpactStats"
import Programs, { servicesData } from "@/components/home/Programs"
import Ecosystem from "@/components/home/Ecosystem"
import Network from "@/components/home/Network"
import FinalCTA from "@/components/home/FinalCTA"
import ServiceModal from "@/components/ServiceModal"
import EventsPreview from "@/components/home/EventsPreview"

export default function Home() {
  const [selectedServiceIndex, setSelectedServiceIndex] = useState<number | null>(null)

  const selectedService =
    selectedServiceIndex !== null
      ? servicesData[selectedServiceIndex]
      : null

  return (
    <div className="page-container relative bg-grid">
      {/* 1. Hero */}
      <Hero />

      {/* 2. Why E-Cell / What We Do */}
      <Purpose />

      {/* 3. Initiatives and Programs */}
      <Programs
        onSelectService={(index) => setSelectedServiceIndex(index)}
      />

      {/* 4. Impact / At a Glance */}
      <ImpactStats />

      {/* Events & Experiences */}
      <EventsPreview />

      {/* 5. E-Cell Ecosystem */}
      <Ecosystem />

      {/* 6. Founder & Industry Network */}
      <Network />

      {/* 7. Final CTA */}
      <FinalCTA />

      {/* Initiative Details Modal */}
      {selectedService && (
        <ServiceModal
          isOpen={selectedServiceIndex !== null}
          onClose={() => setSelectedServiceIndex(null)}
          service={selectedService}
        />
      )}
    </div>
  )
}
