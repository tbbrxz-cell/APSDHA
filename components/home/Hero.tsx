"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { SITE_TAGLINE } from "@/lib/constants";

export default function Hero() {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 400], [0, 26]);
  const yShape = useTransform(scrollY, [0, 400], [0, -28]);
  const yQuote = useTransform(scrollY, [0, 400], [0, 14]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.82]);

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden">
      {/* Warm olive wash, no purple SaaS gradient */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(circle at 16% 4%, rgba(26, 77, 46, 0.18) 0%, transparent 55%), radial-gradient(circle at 92% 80%, rgba(212, 175, 55, 0.08) 0%, transparent 40%)",
        }}
      />

      {/* Texture grid for a subtle institutional feel */}
      <motion.div
        className="absolute inset-0 opacity-[0.04]"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ duration: 32, repeat: Infinity, repeatType: "reverse" }}
        style={{
          backgroundImage:
            "linear-gradient(rgba(212,175,55,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.14) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <motion.div
        className="absolute left-[10%] top-[8%] h-60 w-60 rounded-full bg-army/15 blur-3xl"
        style={{ y: yShape }}
      />
      <motion.div
        className="absolute right-[6%] top-[22%] h-44 w-44 rounded-full bg-gold/10 blur-3xl"
        style={{ y: yShape }}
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

              <p className="mt-6 max-w-xl text-lg font-medium tracking-tight text-white/90 sm:text-xl font-syne">
                {SITE_TAGLINE}
              </p>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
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
            <motion.div
              style={{ y: yQuote }}
              className="glass border border-gold/20 bg-white/[0.06] p-8 shadow-glow-gold"
            >
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white p-1">
                  <Image
                    src="/images/apsacs-black.png"
                    alt="Army Public Schools and Colleges System crest"
                    width={56}
                    height={56}
                    className="h-full w-full object-contain"
                  />
                </div>
                <p className="max-w-[16rem] text-[10px] font-medium uppercase tracking-[0.18em] text-white/55">
                  Army Public Schools and Colleges System
                </p>
              </div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-gold/70" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold/80">
                  From the principal's desk
                </span>
              </div>
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-charcoal-light/90">
                <Image
                  src="/images/aps-dha-campus.svg"
                  alt="Army Public School DHA Lahore campus placeholder"
                  width={560}
                  height={320}
                  className="h-auto w-full object-cover"
                />
              </div>
              <p className="mt-6 font-display-serif text-xl leading-snug text-white/95 sm:text-2xl">
                &ldquo;We do not measure a child by a rank sheet. We measure
                them by the question they ask at assembly the next morning.&rdquo;
              </p>
              <p className="mt-4 text-sm text-white/65">
                — Brig. (Retd.) Principal, APS DHA Lahore
              </p>

              <div className="mt-10 rounded-3xl border border-white/10 bg-charcoal-light/80 p-6">
                <p className="text-sm font-medium uppercase tracking-[0.25em] text-gold-light opacity-90">
                  School snapshot
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                      Founded
                    </p>
                    <p className="mt-1 text-3xl font-semibold text-gold-light">
                      1998
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                      Campus
                    </p>
                    <p className="mt-1 text-3xl font-semibold text-gold-light">
                      Askari 8
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                      Sections
                    </p>
                    <p className="mt-1 text-3xl font-semibold text-gold-light">
                      Girls & Boys
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                      Boards
                    </p>
                    <p className="mt-1 text-3xl font-semibold text-gold-light">
                      FBISE
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.aside>
        </div>
      </motion.div>
    </section>
  );
}
