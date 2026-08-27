'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

// ─── Shared Treatment Item Component ─────────────────────────────────────────

function TreatmentRow({
  name,
  index,
  isDark = false,
}: {
  name: string;
  index: number;
  isDark?: boolean;
}) {
  return (
    <div
      className={cn(
        'group flex items-baseline justify-between py-4 sm:py-5 border-b transition-all duration-300',
        isDark
          ? 'border-white/[0.08] hover:border-gold/50'
          : 'border-charcoal/[0.08] hover:border-botanical/50'
      )}
    >
      <div className="flex items-baseline gap-4 sm:gap-6 pr-4">
        <span
          className={cn(
            'font-sans text-xs tracking-tight uppercase shrink-0 font-light',
            isDark ? 'text-white/30' : 'text-charcoal/40'
          )}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <span
          className={cn(
            'font-display text-[1.15rem] sm:text-[1.3rem] md:text-[1.4rem] font-light leading-[1.3] transition-colors duration-300',
            isDark
              ? 'text-moon-ivory group-hover:text-gold'
              : 'text-charcoal group-hover:text-botanical'
          )}
        >
          {name}
        </span>
      </div>
      <span
        className={cn(
          'font-sans text-xs uppercase tracking-tight opacity-0 group-hover:opacity-100 transition-all duration-300 shrink-0 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
          isDark ? 'text-gold' : 'text-botanical'
        )}
      >
        <ArrowUpRight size={14} />
      </span>
    </div>
  );
}

// ─── TIER 01: ESSENTIAL ──────────────────────────────────────────────────────

const ESSENTIAL_TREATMENTS = [
  'Enzyme Radiance Ritual — Foaming Enzyme',
  'HydraFacial Deluxe',
  'Clear Balance Acne Facial — Dermalogica',
  'Mandeluxe Glow Facial',
  'Two for Glow — Fire & Ice + Vitaglow IV',
];

function TierEssential() {
  return (
    <section className="relative w-full bg-moon-ivory border-b border-charcoal/[0.08] py-20 md:py-32 overflow-hidden">
      {/* Editorial Decorative Background Accent */}
      <span
        aria-hidden="true"
        className="absolute -top-12 -right-8 font-display font-light text-charcoal/[0.03] text-[18rem] md:text-[26rem] leading-none select-none pointer-events-none"
      >
        01
      </span>

      <div className="max-w-site mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Header Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-px bg-botanical/60" />
              <span className="font-sans text-xs tracking-tight uppercase text-botanical font-medium">
                01 / Level One
              </span>
            </div>

            <h3
              className="font-display font-light text-charcoal uppercase leading-[0.95] tracking-tight mb-6"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)' }}
            >
              Essential
              <br />
              <span className="italic text-stone-gray font-light">Facials.</span>
            </h3>

            <p className="font-sans font-light text-stone-gray leading-[1.85] text-[15px] sm:text-base max-w-[440px] mb-8">
              The foundation of radiant skin. Gentle yet effective, these facials maintain hydration, glow, and overall skin health — perfect for regular upkeep and routine skin nutrition.
            </p>

            <div className="flex items-center gap-6 mt-2 pt-6 border-t border-charcoal/[0.06]">
              <div>
                <span className="block font-display text-xl text-charcoal font-light">Upkeep</span>
                <span className="font-sans text-xs uppercase tracking-tight text-stone-gray/60">Category</span>
              </div>
              <div className="w-px h-8 bg-charcoal/[0.08]" />
              <div>
                <span className="block font-display text-xl text-botanical font-light">Luminous</span>
                <span className="font-sans text-xs uppercase tracking-tight text-stone-gray/60">Finish</span>
              </div>
            </div>
          </div>

          {/* Treatment List Column */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="border-t border-charcoal/[0.1]">
              {ESSENTIAL_TREATMENTS.map((treatment, idx) => (
                <TreatmentRow key={treatment} name={treatment} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TIER 02: THERAPEUTIC ────────────────────────────────────────────────────

const THERAPEUTIC_TREATMENTS = [
  'HydraFacial Platinum',
  'O₂ Derm Oxy Facial — Oxygen Vitality Facial',
  'Dual Element Fire & Ice Cryo Facial',
  'ZO Obagi Hydraboost Therapy Facial',
  'Forma RF Tech Touch Therapy Facial',
  'Elixir PRF Restore Therapy Facial',
];

function TierTherapeutic() {
  return (
    <section className="relative w-full bg-soft-ivory border-b border-charcoal/[0.08] py-20 md:py-32 overflow-hidden">
      {/* Editorial Decorative Background Accent */}
      <span
        aria-hidden="true"
        className="absolute -top-12 -left-8 font-display font-light text-charcoal/[0.03] text-[18rem] md:text-[26rem] leading-none select-none pointer-events-none"
      >
        02
      </span>

      <div className="max-w-site mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Treatment List Column */}
          <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col">
            <div className="border-t border-charcoal/[0.1]">
              {THERAPEUTIC_TREATMENTS.map((treatment, idx) => (
                <TreatmentRow key={treatment} name={treatment} index={idx} />
              ))}
            </div>
          </div>

          {/* Header Column */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col lg:pl-6">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-px bg-botanical/60" />
              <span className="font-sans text-xs tracking-tight uppercase text-botanical font-medium">
                02 / Level Two
              </span>
            </div>

            <h3
              className="font-display font-light text-charcoal uppercase leading-[0.95] tracking-tight mb-6"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)' }}
            >
              Therapeutic
              <br />
              <span className="italic text-botanical font-light">Facials.</span>
            </h3>

            <p className="font-sans font-light text-stone-gray leading-[1.85] text-[15px] sm:text-base max-w-[440px] mb-8">
              Targeted solutions for specific concerns like acne, pigmentation, and sensitivity. These physician-calibrated treatments correct, restore, and strengthen the skin barrier over time.
            </p>

            <div className="flex items-center gap-6 mt-2 pt-6 border-t border-charcoal/[0.06]">
              <div>
                <span className="block font-display text-xl text-charcoal font-light">Corrective</span>
                <span className="font-sans text-xs uppercase tracking-tight text-stone-gray/60">Protocol</span>
              </div>
              <div className="w-px h-8 bg-charcoal/[0.08]" />
              <div>
                <span className="block font-display text-xl text-botanical font-light">Restorative</span>
                <span className="font-sans text-xs uppercase tracking-tight text-stone-gray/60">Benefit</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TIER 03: PRECISION PERFORMANCE ─────────────────────────────────────────

function TierPrecision() {
  return (
    <section className="relative w-full bg-moon-ivory border-b border-charcoal/[0.08] py-20 md:py-32 overflow-hidden">
      <span
        aria-hidden="true"
        className="absolute -top-12 -right-8 font-display font-light text-charcoal/[0.03] text-[18rem] md:text-[26rem] leading-none select-none pointer-events-none"
      >
        03
      </span>

      <div className="max-w-site mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Header Column */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-px bg-botanical/60" />
              <span className="font-sans text-xs tracking-tight uppercase text-botanical font-medium">
                03 / Level Three
              </span>
            </div>

            <h3
              className="font-display font-light text-charcoal uppercase leading-[0.95] tracking-tight mb-6"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)' }}
            >
              Precision Performance
              <br />
              <span className="italic text-botanical font-light">Facials.</span>
            </h3>

            <p className="font-sans font-light text-stone-gray leading-[1.85] text-[15px] sm:text-base max-w-[500px] mb-8">
              High-efficacy, result-driven treatments. Using advanced devices and clinical-grade actives, these facials refine texture, enhance radiance, and address early signs of aging with measurable transformation.
            </p>

            <div className="flex items-center gap-6 pt-6 border-t border-charcoal/[0.06]">
              <div>
                <span className="block font-display text-xl text-charcoal font-light">Targeted</span>
                <span className="font-sans text-xs uppercase tracking-tight text-stone-gray/60">Technology</span>
              </div>
              <div className="w-px h-8 bg-charcoal/[0.08]" />
              <div>
                <span className="block font-display text-xl text-botanical font-light">High Efficacy</span>
                <span className="font-sans text-xs uppercase tracking-tight text-stone-gray/60">Outcome</span>
              </div>
            </div>
          </div>

          {/* Clinical Doctor Consultation Notice */}
          <div className="lg:col-span-6">
            <div className="bg-soft-ivory border border-charcoal/[0.1] p-8 sm:p-10 md:p-12 rounded-[2px] relative flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-charcoal/[0.08]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-botanical animate-pulse" />
                    <span className="font-sans text-xs tracking-tight uppercase text-botanical font-medium">
                      Physician Review Required
                    </span>
                  </div>
                  <span className="font-sans text-xs tracking-tight uppercase text-stone-gray/60">
                    In-Clinic Protocol
                  </span>
                </div>

                <h4 className="font-display text-2xl sm:text-[1.75rem] font-light text-charcoal mb-4 leading-snug">
                  Tailored to Your Skin Tolerances
                </h4>

                <p className="font-sans font-light text-stone-gray text-[14.5px] sm:text-[15px] leading-[1.85] mb-6">
                  These require doctor review or intervention as they are highly customized and advanced facials so if you want more information you need to drop by directly at the clinic and discuss it with us.
                </p>
              </div>

              <div className="pt-6 border-t border-charcoal/[0.08] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <Link
                  href="https://wa.me/918971725522?text=I%20would%20like%20to%20consult%20a%20doctor%20about%20Precision%20Performance%20Facials."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-botanical text-moon-ivory font-sans text-xs uppercase tracking-tight px-6 py-3.5 transition-all duration-300 hover:bg-botanical/90 group font-medium shadow-sm"
                >
                  <span>Consult With Our Doctors</span>
                  <ArrowUpRight size={14} strokeWidth={1.8} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <span className="font-sans text-xs uppercase tracking-tight text-stone-gray/60 text-center sm:text-right">
                  Luna Clinic • Indiranagar
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TIER 04: SUPER FACIALS ──────────────────────────────────────────────────

function TierSuper() {
  return (
    <section className="relative w-full bg-[#EDE8E0] border-b border-charcoal/[0.08] py-20 md:py-32 overflow-hidden">
      <span
        aria-hidden="true"
        className="absolute -top-12 -left-8 font-display font-light text-charcoal/[0.03] text-[18rem] md:text-[26rem] leading-none select-none pointer-events-none"
      >
        04
      </span>

      <div className="max-w-site mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Clinical Doctor Consultation Notice */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="bg-moon-ivory border border-charcoal/[0.1] p-8 sm:p-10 md:p-12 rounded-[2px] relative flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-charcoal/[0.08]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-botanical animate-pulse" />
                    <span className="font-sans text-xs tracking-tight uppercase text-botanical font-medium">
                      Physician Review Required
                    </span>
                  </div>
                  <span className="font-sans text-xs tracking-tight uppercase text-stone-gray/60">
                    Advanced Synergy
                  </span>
                </div>

                <h4 className="font-display text-2xl sm:text-[1.75rem] font-light text-charcoal mb-4 leading-snug">
                  Advanced Synergistic Modalities
                </h4>

                <p className="font-sans font-light text-stone-gray text-[14.5px] sm:text-[15px] leading-[1.85] mb-6">
                  These require doctor review or intervention as they are highly customized and advanced facials so if you want more information you need to drop by directly at the clinic and discuss it with us.
                </p>
              </div>

              <div className="pt-6 border-t border-charcoal/[0.08] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <Link
                  href="https://wa.me/918971725522?text=I%20would%20like%20to%20consult%20a%20doctor%20about%20Super%20Facials."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-botanical text-moon-ivory font-sans text-xs uppercase tracking-tight px-6 py-3.5 transition-all duration-300 hover:bg-botanical/90 group font-medium shadow-sm"
                >
                  <span>Consult With Our Doctors</span>
                  <ArrowUpRight size={14} strokeWidth={1.8} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <span className="font-sans text-xs uppercase tracking-tight text-stone-gray/60 text-center sm:text-right">
                  Luna Clinic • Indiranagar
                </span>
              </div>
            </div>
          </div>

          {/* Header Column */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col lg:pl-4">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-px bg-botanical/60" />
              <span className="font-sans text-xs tracking-tight uppercase text-botanical font-medium">
                04 / Level Four
              </span>
            </div>

            <h3
              className="font-display font-light text-charcoal uppercase leading-[0.95] tracking-tight mb-6"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)' }}
            >
              Super
              <br />
              <span className="italic text-botanical font-light">Facials.</span>
            </h3>

            <p className="font-sans font-light text-stone-gray leading-[1.85] text-[15px] sm:text-base max-w-[500px] mb-8">
              Next-level treatments that push results further. Concentrated actives and advanced techniques work synergistically to deliver dramatic improvements in skin tone, texture, and vitality.
            </p>

            <div className="flex items-center gap-6 pt-6 border-t border-charcoal/[0.06]">
              <div>
                <span className="block font-display text-xl text-charcoal font-light">Synergistic</span>
                <span className="font-sans text-xs uppercase tracking-tight text-stone-gray/60">Actives</span>
              </div>
              <div className="w-px h-8 bg-charcoal/[0.08]" />
              <div>
                <span className="block font-display text-xl text-botanical font-light">Dramatic</span>
                <span className="font-sans text-xs uppercase tracking-tight text-stone-gray/60">Vitality</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TIER 05: ULTRA LUXE ─────────────────────────────────────────────────────

function TierUltraLuxe() {
  return (
    <section className="relative w-full bg-midnight py-24 md:py-36 overflow-hidden border-b border-white/5" style={{ backgroundColor: '#223348' }}>
      <span
        aria-hidden="true"
        className="absolute -top-12 -right-8 font-display font-light text-white/[0.02] text-[18rem] md:text-[26rem] leading-none select-none pointer-events-none"
      >
        05
      </span>

      <div className="max-w-site mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Header Column */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-gold/50" />
              <span className="font-sans text-xs tracking-tight uppercase text-gold font-medium">
                05 / The Pinnacle
              </span>
            </div>

            <h3
              className="font-display font-light text-moon-ivory uppercase leading-[0.95] tracking-tight mb-6"
              style={{ fontSize: 'clamp(2.5rem, 5.5vw, 5rem)' }}
            >
              Ultra Luxe
              <br />
              <span className="italic font-light" style={{ color: '#B9985B' }}>
                Facials.
              </span>
            </h3>

            <p className="font-sans font-light leading-[1.9] text-[15px] sm:text-base max-w-[480px] mb-10 text-moon-ivory/80">
              The ultimate aesthetic indulgence. These facials combine rare bio-actives, proprietary regenerative factors, and advanced machine touch for an unparalleled sensory and results-driven experience, leaving the skin rejuvenated and luminous.
            </p>

            <div className="flex items-center gap-4">
              <Link
                href="https://wa.me/918971725522?text=I%20would%20like%20to%20reserve%20an%20Ultra%20Luxe%20Facial%20experience."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-midnight font-sans text-xs uppercase tracking-tight px-8 py-4 transition-all duration-300 group font-medium"
              >
                Reserve Ultra Luxe Session
                <ArrowUpRight size={14} strokeWidth={1.8} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Luxury Editorial Showcase Box */}
          <div className="lg:col-span-6">
            <div className="border border-white/10 bg-white/[0.02] backdrop-blur-sm p-8 sm:p-12 rounded-[2px] relative">
              <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-8">
                <span className="font-sans text-xs tracking-tight uppercase text-gold/90 font-medium">
                  PRIVATE SANCTUARY SUITE
                </span>
                <span className="font-sans text-xs tracking-tight uppercase text-white/40">
                  BY APPOINTMENT ONLY
                </span>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-display text-2xl text-moon-ivory font-light mb-1">
                    Multi-Vector Cellular Rejuvenation
                  </h4>
                  <p className="font-sans text-[14px] text-moon-ivory/60 font-light leading-relaxed">
                    Custom combinations of deep tissue RF remodelling, hyperbaric oxygen infusion, autologous growth factors, and cold-laser toning.
                  </p>
                </div>

                <div className="h-px bg-white/5" />

                <div>
                  <h4 className="font-display text-2xl text-moon-ivory font-light mb-1">
                    End-to-End Physician Supervision
                  </h4>
                  <p className="font-sans text-[14px] text-moon-ivory/60 font-light leading-relaxed">
                    Continuous real-time skin diagnostics, bespoke formulation mixing, and post-treatment barrier recovery kits included.
                  </p>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between text-moon-ivory/50 font-sans text-xs tracking-tight uppercase">
                <span>Tailored Dosing</span>
                <span>Zero Compromise</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Main Export ─────────────────────────────────────────────────────────────

export interface FacialTiersProps {
  className?: string;
}

export function FacialTiers({ className }: FacialTiersProps) {
  return (
    <div id="facial-tiers" className={className}>
      <TierEssential />
      <TierTherapeutic />
      <TierPrecision />
      <TierSuper />
      <TierUltraLuxe />
    </div>
  );
}
