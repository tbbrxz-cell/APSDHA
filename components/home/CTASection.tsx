"use client";

import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/shared/SectionWrapper";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

export default function CTASection() {
  return (
    <SectionWrapper className="section-y">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl border border-gold/25 bg-army-dark/40 p-8 sm:p-12 lg:p-16"
        >
          {/* Subtle texture, no purple blob */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(212,175,55,0.4) 0, rgba(212,175,55,0.4) 1px, transparent 1px, transparent 14px)",
            }}
          />
          <div
            className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
            aria-hidden
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow">Admissions · 2026–2027</p>
              <h2 className="mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
                Walk the grounds.
                <br />
                <span className="font-display-serif italic text-gold-light">
                  Bring your child.
                </span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
                The next open day is a Saturday in March. You will sit in on a
                real class, eat lunch in the mess, and leave with a paper
                admission packet — not a sales pitch.
              </p>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="flex items-start gap-3 border-l border-gold/40 pl-4">
                <Calendar className="mt-0.5 h-4 w-4 text-gold-light" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold/80">
                    Open day
                  </p>
                  <p className="mt-0.5 text-sm text-white/80">
                    Saturday, 14 March 2026 · 9 a.m. sharp
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 border-l border-gold/40 pl-4">
                <MapPin className="mt-0.5 h-4 w-4 text-gold-light" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold/80">
                    Report to
                  </p>
                  <p className="mt-0.5 text-sm text-white/80">
                    Main gate, Askari 8, off Faisal Ghuman Road
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <LiquidButton
                  asChild
                  href="/admissions"
                  size="lg"
                  className="font-bold tracking-tight"
                >
                  Begin an application
                  <ArrowRight className="h-4 w-4" />
                </LiquidButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md border border-white/15 px-5 text-sm font-semibold text-white/80 transition-colors hover:border-gold/50 hover:text-gold-light"
                >
                  Ask a question
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
