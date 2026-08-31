"use client";

import { useState } from 'react';
import Image from 'next/image';
import ProgramIcon from '../program/ProgramIcon';
import type { VisionCard, SixValue, Pillar, LocationItem } from '../../../lib/about/types';

interface AboutPageClientProps {
  visionMissionData: {
    header: { label: string; title: string };
    cards: VisionCard[];
    missions: string[];
  };
  sixValuesData: {
    header: { eyebrow: string; title: string; description: string };
    values: SixValue[];
  };
  fivePillarsData: {
    header: { label: string; title: string; description: string };
    pillars: Pillar[];
  };
  locationData: {
    header: { label: string; title: string; description: string };
    locations: LocationItem[];
  };
  historyData: {
    header: { label: string; title: string; content: string[] };
    image: { src: string; alt: string };
  };
}

export default function AboutPageClient({
  visionMissionData,
  sixValuesData,
  fivePillarsData,
  locationData,
  historyData,
}: AboutPageClientProps) {
  const [activePillarId, setActivePillarId] = useState(fivePillarsData.pillars[0].id);

  const activePillar = fivePillarsData.pillars.find(p => p.id === activePillarId) || fivePillarsData.pillars[0];

  const nodePositions = [
    { top: '15%', left: '50%' },
    { top: '45%', left: '85%' },
    { top: '85%', left: '70%' },
    { top: '85%', left: '30%' },
    { top: '45%', left: '15%' },
  ];

  return (
    <div className="bg-surau-cream text-slate-900 min-h-screen scroll-smooth">

      {/* ===== SECTION 1: HISTORY ===== */}
      <section id="sejarah" className="py-20 px-4 md:px-12 lg:px-20 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="w-full lg:w-1/2 flex flex-col justify-center order-2 lg:order-1">
              <span className="text-[#ffcb2e] font-bold tracking-widest text-xs uppercase mb-4 block">
                {historyData.header.label}
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1157b3] leading-tight mb-8 relative">
                {historyData.header.title}
                <div className="absolute -bottom-3 left-0 w-20 h-1.5 bg-[#ffcb2e] rounded-full"></div>
              </h2>
              <div className="flex flex-col gap-5 text-gray-700 text-base md:text-lg leading-relaxed">
                {historyData.header.content.map((paragraph, index) => (
                  <p key={index} className="text-justify md:text-left">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="w-full lg:w-1/2 order-1 lg:order-2 relative">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/50 group">
                <Image
                  src={historyData.image.src}
                  alt={historyData.image.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-[#1157b3]/10 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <div className="absolute top-0 left-0 -z-10 translate-x-6 translate-y-6 lg:translate-x-10 lg:translate-y-10 w-full aspect-[4/3] bg-blue-200/30 rounded-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 2: VISION & MISSION ===== */}
      <section id="visi-misi" className="py-20 px-4 md:px-12 lg:px-24 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-[#ffcb2e] font-bold tracking-widest text-xs uppercase mb-4 block">
              {visionMissionData.header.label}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1157b3] leading-tight">
              {visionMissionData.header.title}
            </h2>
          </div>

          {/* Pernyataan Visi */}
          <div className="relative bg-[#1157b3] rounded-[2.5rem] px-6 py-12 md:px-16 md:py-16 mb-16 overflow-hidden shadow-xl">
            <svg className="absolute -top-4 -left-4 w-28 h-28 text-white/10" fill="currentColor" viewBox="0 0 24 24"><path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z"/></svg>
            <p className="relative text-white text-xl md:text-3xl lg:text-4xl font-bold leading-snug md:leading-tight text-center max-w-4xl mx-auto">
              Menjadi pusat inkubator pemuda-pemudi yang{' '}
              <span className="text-[#ffcb2e]">Cinta Masjid</span> dan{' '}
              <span className="text-[#ffcb2e]">Cinta Qur&apos;an</span> dalam mewujudkan generasi yang{' '}
              <span className="text-[#ffcb2e]">Terdidik &amp; Terpimpin</span>.
            </p>
          </div>

          {/* 3 Nilai Inti Visi */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
            {visionMissionData.cards.map((card) => (
              <div
                key={card.id}
                className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center"
              >
                <div className="bg-[#1157b3] w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-md">
                  <ProgramIcon name={card.iconName} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {card.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          {/* Misi */}
          <div className="max-w-2xl mx-auto text-center mb-10">
            <span className="text-[#ffcb2e] font-bold tracking-widest text-xs uppercase mb-3 block">
              — MISI KAMI
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-[#1157b3]">
              Empat Langkah Mewujudkan Visi
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
            {visionMissionData.missions.map((mission, i) => (
              <div
                key={i}
                className="flex items-start gap-4 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <span className="shrink-0 w-9 h-9 rounded-full bg-[#1157b3] text-[#ffcb2e] font-bold flex items-center justify-center text-sm">
                  {i + 1}
                </span>
                <p className="text-gray-700 text-sm md:text-base leading-relaxed pt-1">
                  {mission}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 3: FIVE PILLARS ===== */}
      <section id="lima-pilar" className="pt-24 pb-20 px-4 md:px-12 lg:px-20">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-[#ffcb2e] font-bold tracking-widest text-xs uppercase mb-4 block">
            {fivePillarsData.header.label}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 text-[#1157b3]">
            {fivePillarsData.header.title}
          </h1>
          <p className="text-gray-600 md:text-lg">
            {fivePillarsData.header.description}
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Node Graph */}
          <div className="relative w-full aspect-square max-w-md mx-auto">
            <svg className="absolute inset-0 w-full h-full -z-10" pointerEvents="none">
              {nodePositions.map((pos, i) => (
                <line
                  key={i} x1="50%" y1="50%" x2={pos.left} y2={pos.top}
                  stroke="#1157b3" strokeWidth="2" strokeDasharray="5,5" className="opacity-40"
                />
              ))}
            </svg>

            <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-28 h-28 md:w-32 md:h-32 bg-[#1157b3] rounded-full flex flex-col items-center justify-center text-white shadow-xl border-2 border-dashed border-[#ffcb2e] z-10">
              <span className="font-bold text-lg">5 Pilar</span>
              <span className="text-[10px] uppercase tracking-wider text-white/80">Kemakmuran</span>
            </div>

            {fivePillarsData.pillars.map((pillar, index) => {
              const isActive = pillar.id === activePillarId;
              const pos = nodePositions[index];
              return (
                <button
                  key={pillar.id}
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`absolute w-20 h-20 md:w-24 md:h-24 -translate-x-1/2 -translate-y-1/2 rounded-full flex flex-col items-center justify-center gap-1 shadow-lg transition-all duration-300 z-10 border-2
                    ${isActive
                      ? 'bg-[#ffcb2e] border-white text-[#1157b3] scale-110 shadow-[#ffcb2e]/50'
                      : 'bg-[#1157b3] border-[#1157b3] text-white hover:bg-blue-700'
                    }`}
                  style={{ top: pos.top, left: pos.left }}
                >
                  <ProgramIcon name={pillar.iconName} className="w-5 h-5 md:w-6 md:h-6" />
                  <span className="text-[9px] md:text-[10px] text-center leading-tight px-2 font-medium">
                    {pillar.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Card */}
          <div className="bg-white rounded-[2rem] p-5 md:p-7 shadow-2xl relative overflow-hidden self-center w-full">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-[#1157b3] w-9 h-9 rounded-lg flex items-center justify-center text-[#ffcb2e] shrink-0">
                <ProgramIcon name={activePillar.iconName} className="w-4 h-4" />
              </div>
              <h2 className="text-base md:text-lg font-bold leading-tight">
                {activePillar.title}
              </h2>
            </div>

            <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
              {activePillar.description}
            </p>
          </div>
        </div>
      </section>

      {/* ===== SECTION 4: SIX VALUES ===== */}
      <section id="enam-nilai" className="py-20 px-4 md:px-12 lg:px-20 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="mb-5 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.35em] text-[#ffcb2e]">
              <span className="h-px w-8 bg-[#ffcb2e]" />
              {sixValuesData.header.eyebrow}
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-[#1157b3] sm:text-5xl lg:text-6xl">
              {sixValuesData.header.title}
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-[#1157b3]/80 sm:text-lg">
              {sixValuesData.header.description}
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {sixValuesData.values.map((value) => (
              <article
                key={value.id}
                className="group relative overflow-hidden rounded-[2rem] border border-[#1157b3] bg-[#1157b3]/90 p-8 shadow-[0_14px_40px_rgba(0,0,0,0.12)] transition-transform duration-300 hover:-translate-y-1 hover:border-[#ffcb2e]"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-[#1157b3]" />
                <div className="mb-10 inline-flex rounded-full border border-[#ffcb2e]/30 px-4 py-1 text-sm font-medium uppercase tracking-[0.35em] text-white/80">
                  Value
                </div>
                <h3 className="text-2xl font-semibold text-white">
                  {value.title}
                </h3>
                <p className="mt-5 text-base leading-8 text-white/75">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 5: LOCATION ===== */}
      <section id="lokasi" className="py-20 px-4 md:px-12 lg:px-24 border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-16">
            <span className="text-[#ffcb2e] font-bold tracking-widest text-xs uppercase mb-4 block">
              {locationData.header.label}
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#1157b3] leading-tight mb-4">
              {locationData.header.title}
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              {locationData.header.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {locationData.locations.map((loc) => (
              <div
                key={loc.id}
                className="bg-white rounded-3xl p-8 shadow-sm flex flex-col h-full border border-gray-100"
              >
                <div className="bg-[#1157b3] w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  <ProgramIcon name={loc.iconName} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  {loc.title}
                </h3>
                <div className="flex items-start gap-2 mb-8 flex-grow">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#1157b3] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {loc.address}
                  </p>
                </div>
                <p className="text-[#1157b3] text-xs font-semibold mt-auto">
                  {loc.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
