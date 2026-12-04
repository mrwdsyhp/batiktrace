import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Building2,
  CheckCircle2,
  Factory,
  Fingerprint,
  Globe2,
  Info,
  Landmark,
  Network,
  Scale,
} from 'lucide-react';
import { GOVERNANCE_ACTORS, GovernanceActor } from '../data/governanceData';

export const GovernancePage: React.FC = () => {
  const [selectedActor, setSelectedActor] = useState<GovernanceActor>(
    GOVERNANCE_ACTORS[0]
  );

  const flowActors = GOVERNANCE_ACTORS.filter((a) => a.positionType === 'flow');
  const standardActor = GOVERNANCE_ACTORS.find(
    (a) => a.positionType === 'standardization'
  );

  const iconForActor = (id: string) => {
    switch (id) {
      case 'ikm-batik':
        return <Factory className="h-[18px] w-[18px]" strokeWidth={1.75} />;
      case 'dinas-daerah':
        return <Building2 className="h-[18px] w-[18px]" strokeWidth={1.75} />;
      case 'smesco-umkm':
        return <Landmark className="h-[18px] w-[18px]" strokeWidth={1.75} />;
      case 'peruri-dpp':
        return <Fingerprint className="h-[18px] w-[18px]" strokeWidth={1.75} />;
      case 'kemendag-importir':
        return <Globe2 className="h-[18px] w-[18px]" strokeWidth={1.75} />;
      case 'kemenperin':
      default:
        return <Scale className="h-[18px] w-[18px]" strokeWidth={1.75} />;
    }
  };

  return (
    <div className="animate-enter space-y-6">
      <div className="border-b border-[#E6E1D8] pb-5">
        <p className="text-[12px] font-medium text-[#765442]">
          Arsitektur Kelembagaan KTI
        </p>
        <h1 className="mt-1 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#26251F] sm:text-[32px]">
          Governance — Model Tata Kelola Multi-Aktor
        </h1>
        <p className="mt-1 text-[14px] text-[#6B675C]">
          Pemetaan peran enam aktor dalam ekosistem Digital Product Passport
          untuk mendukung daya saing ekspor industri kreatif batik
          berkelanjutan.
        </p>

        <div className="mt-4 flex items-start gap-2.5 rounded-md border border-[#E6E1D8] bg-white p-3.5 text-xs text-[#6B675C]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#765442]" strokeWidth={1.75} />
          <p>
            <strong className="text-[#26251F]">Catatan Model Konseptual:</strong>{' '}
            Diagram dan pembagian peran di halaman ini merupakan{' '}
            <strong className="text-[#26251F]">
              model konseptual tata kelola penelitian
            </strong>{' '}
            untuk Karya Tulis Ilmiah, bukan klaim bahwa seluruh lembaga tersebut
            telah terintegrasi secara operasional dalam satu sistem.
          </p>
        </div>
      </div>

      {/* Conceptual Flow Diagram */}
      <div className="rounded-lg border border-[#E6E1D8] bg-white p-6">
        <div className="flex items-center gap-2 text-[#26251F]">
          <Network className="h-[18px] w-[18px] text-[#303E59]" strokeWidth={1.75} />
          <h2 className="text-sm font-semibold">
            Diagram Alur Tata Kelola Konseptual (6 Aktor)
          </h2>
        </div>
        <p className="mt-1 text-xs text-[#6B675C]">
          Pilih salah satu blok aktor pada diagram untuk melihat rincian peran
          dan kontribusinya pada Digital Product Passport.
        </p>

        <div className="mt-5 flex flex-col items-stretch gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          {flowActors.map((actor, index) => {
            const active = selectedActor.id === actor.id;
            return (
              <React.Fragment key={actor.id}>
                <button
                  type="button"
                  onClick={() => setSelectedActor(actor)}
                  className={`flex-1 rounded-md border p-3.5 text-left transition-colors duration-150 ${
                    active
                      ? 'border-[#303E59] bg-[#303E59] text-white'
                      : 'border-[#E6E1D8] bg-[#F7F5F0] text-[#26251F] hover:bg-[#EFECE4]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[11px] font-semibold tabular-nums ${
                        active ? 'text-[#E6E1D8]' : 'text-[#765442]'
                      }`}
                    >
                      0{actor.order}
                    </span>
                    <span className={active ? 'text-white' : 'text-[#6B675C]'}>
                      {iconForActor(actor.id)}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs font-semibold tracking-wide uppercase">
                    {actor.name}
                  </p>
                  <p
                    className={`mt-1 text-[11px] leading-snug ${
                      active ? 'text-white/80' : 'text-[#6B675C]'
                    }`}
                  >
                    {actor.roleTitle}
                  </p>
                </button>

                {index < flowActors.length - 1 && (
                  <div className="flex items-center justify-center text-[#6B675C]">
                    <ArrowRight
                      className="hidden h-4 w-4 lg:block"
                      strokeWidth={1.75}
                    />
                    <ArrowDown
                      className="h-4 w-4 lg:hidden"
                      strokeWidth={1.75}
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Kementerian Perindustrian as Standardization Actor */}
        {standardActor && (
          <div className="mt-6 border-t border-dashed border-[#E6E1D8] pt-5">
            <div className="mb-2.5 flex items-center justify-center gap-2 text-[11px] font-semibold tracking-wider text-[#6B675C] uppercase">
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>
                Acuan Standardisasi Industri Lintas Proses &amp; Atribut Produk
              </span>
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
            </div>
            <button
              type="button"
              onClick={() => setSelectedActor(standardActor)}
              className={`w-full rounded-md border p-4 text-left transition-colors duration-150 ${
                selectedActor.id === standardActor.id
                  ? 'border-[#303E59] bg-[#303E59] text-white'
                  : 'border-[#E6E1D8] bg-[#F7F5F0] text-[#26251F] hover:bg-[#EFECE4]'
              }`}
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-md border ${
                      selectedActor.id === standardActor.id
                        ? 'border-white/20 bg-white/10 text-white'
                        : 'border-[#E6E1D8] bg-white text-[#303E59]'
                    }`}
                  >
                    {iconForActor(standardActor.id)}
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase">
                      {standardActor.name}
                    </p>
                    <p
                      className={`text-xs ${
                        selectedActor.id === standardActor.id
                          ? 'text-white/80'
                          : 'text-[#6B675C]'
                      }`}
                    >
                      {standardActor.roleTitle} — Memberikan acuan standar
                      industri terhadap proses dan informasi produk
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-md border px-2.5 py-1 text-[11px] font-medium ${
                    selectedActor.id === standardActor.id
                      ? 'border-white/25 bg-white/10 text-white'
                      : 'border-[#E6E1D8] bg-white text-[#765442]'
                  }`}
                >
                  Aktor Standardisasi
                </span>
              </div>
            </button>
          </div>
        )}
      </div>

      {/* Selected Actor Detail + All 6 Actors Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-lg border border-[#E6E1D8] bg-white p-5 lg:col-span-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#E6E1D8] bg-[#F7F5F0] text-[#303E59]">
              {iconForActor(selectedActor.id)}
            </div>
            <div>
              <span className="text-[10px] font-semibold tracking-wider text-[#765442] uppercase">
                Fokus Aktor Terpilih
              </span>
              <h3 className="text-base font-semibold text-[#26251F]">
                {selectedActor.name}
              </h3>
            </div>
          </div>

          <p className="mt-3 rounded-md border border-[#E6E1D8] bg-[#F7F5F0] px-3 py-2 text-xs font-medium text-[#26251F]">
            {selectedActor.roleTitle}
          </p>

          <h4 className="mt-4 text-[11px] font-semibold tracking-wider text-[#6B675C] uppercase">
            Peran dalam Model Konseptual
          </h4>
          <ul className="mt-2.5 space-y-2">
            {selectedActor.responsibilities.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#26251F]"
              >
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#77775F]"
                  strokeWidth={1.75}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-3.5 text-xs">
            <span className="font-semibold text-[#26251F]">
              Kontribusi terhadap DPP:
            </span>
            <p className="mt-1 text-[#6B675C]">
              {selectedActor.dppContribution}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
          {GOVERNANCE_ACTORS.map((actor) => (
            <button
              key={actor.id}
              type="button"
              onClick={() => setSelectedActor(actor)}
              className={`rounded-lg border p-4 text-left transition-colors duration-150 ${
                selectedActor.id === actor.id
                  ? 'border-[#303E59] bg-white ring-1 ring-[#303E59]'
                  : 'border-[#E6E1D8] bg-white hover:bg-[#F7F5F0]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#26251F]">
                  {actor.order}. {actor.name}
                </span>
                <span className="text-[#6B675C]">
                  {iconForActor(actor.id)}
                </span>
              </div>
              <p className="mt-1 text-[11px] font-medium text-[#765442]">
                {actor.roleTitle}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#6B675C]">
                {actor.responsibilities[0]}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
