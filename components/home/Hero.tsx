"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 400], [0, 80]);
  const y2 = useTransform(scrollY, [0, 400], [0, -60]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.7]);

  return (
    <section className="relative flex min-h-[90vh] min-h-[90dvh] items-center overflow-hidden">
      {/* No purple gradient. Only a thin warm-olive wash. */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(ellipse at 15% 0%, rgba(26, 77, 46, 0.18) 0%, transparent 60%)",
        }}
      />

      {/* Faint grid lines as a newspaper/military-publication texture */}
      <motion.div
        className="absolute inset-0 opacity-[0.05]"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ duration: 30, repeat: Infinity, repeatType: "reverse" }}
        style={{
          backgroundImage:
            "linear-gradient(rgba(212,175,55,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.18) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <motion.div
        className="animate-float-slow absolute right-[6%] top-[18%] h-32 w-32 rounded-full bg-army/15 blur-3xl"
        style={{ y: y2 }}
      />

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0C0A] to-transparent" />

      <motion.div
        style={{ opacity }}
        className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT — Asymmetric headline column, not center-stacked */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Real eyebrow label — no sparkle emoji */}
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-gold/70" />
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold/90">
                  Est. under the patronage of the Pakistan Army
                </span>
              </div>

              <h1 className="text-[2.6rem] font-bold leading-[0.95] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
                <span className="block">APS</span>
                <span className="block font-display-serif italic text-gold-light">
                  DHA Lahore
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg font-medium tracking-tight text-white/105 sm:text-xl font-syne">
                {SITE_TAGLINE}
              </p>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/55 sm:text-base">
                On the grounds of Askari 8, just off Faisal Ghuman Road, our
                students read Plato at eight and play hockey by four — because
                a mind shaped by the army expects both rigour and movement.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <LiquidButton
                  asChild
                  href="/admissions"
                  size="xl"
                  className="font-bold tracking-tight"
                >
                  Apply for 2026
                  <ArrowRight className="h-4 w-4" />
                </LiquidButton>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-white/70 transition-colors hover:text-gold-light"
                >
                  Read our story
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* RIGHT — Editorial sidebar: a real, specific school detail block */}
          <motion.aside
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="border-l border-gold/40 pl-6 lg:pl-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold/80">
                From the principal's desk
              </p>
              <p className="mt-4 font-display-serif text-xl leading-snug text-white/90 sm:text-2xl">
                &ldquo;We do not measure a child by a rank sheet. We measure
                them by the question they ask at assembly the next
                morning.&rdquo;
              </p>
              <p className="mt-5 text-sm text-white/55">
                — Brig. (Retd.) Principal, APS DHA Lahore
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Founded
                </p>
                <p className="mt-1 font-display-serif text-3xl text-gold-light">
                  1998
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Campus
                </p>
                <p className="mt-1 font-display-serif text-3xl text-gold-light">
                  Askari 8
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Sections
                </p>
                <p className="mt-1 font-display-serif text-3xl text-gold-light">
                  Girls &amp; Boys
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Boards
                </p>
                <p className="mt-1 font-display-serif text-3xl text-gold-light">
                  FBISE
                </p>
              </div>
            </div>
          </motion.aside>
        </div>
      </motion.div>
    </section>
  );
}
