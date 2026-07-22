"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, Users, Calendar, Home } from "lucide-react";
import SectionWrapper from "@/components/shared/SectionWrapper";

const stats = [
  {
    value: "2,500+",
    label: "Students enrolled",
    detail: "Pre-nursery through Grade 12, both sections running parallel shifts.",
  },
  {
    value: "150+",
    label: "Teaching & non-teaching staff",
    detail: "Including six PhD-holders and four FBISE paper markers.",
  },
  {
    value: "1998",
    label: "Year the gate first opened",
    detail: "Founded by the Army Welfare Trust on a 12-kanal allotment in Askari 8.",
  },
  {
    value: "4",
    label: "Houses — Iqbal, Jinnah, Sir Syed, Liaquat",
    detail: "Each house fields a team in the annual inter-house championship.",
  },
];

export default function StatsSection() {
  return (
    <SectionWrapper className="section-y">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT — Editorial headline (asymmetric, NOT centered) */}
          <div className="lg:col-span-5">
            <p className="eyebrow">An honest reckoning</p>
            <h2 className="mt-4 text-4xl leading-[1.05] sm:text-5xl">
              The numbers
              <br />
              <span className="font-display-serif italic text-gold-light">
                that matter
              </span>
              <span className="text-gold">.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
              We don't pad our figures. Below is the school, by the
              figures — and the context that makes each one meaningful.
            </p>
            <a
              href="/about"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-light transition-colors hover:text-gold"
            >
              Read the full history
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* RIGHT — Asymmetric list, not a 4-up card grid */}
          <div className="lg:col-span-7">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {stats.map((s, i) => (
                <motion.li
                  key={s.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="grid grid-cols-12 items-baseline gap-3 py-7 sm:py-9"
                >
                  <span className="col-span-1 font-mono text-xs text-white/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="col-span-11 font-display-serif text-4xl text-gold-light sm:col-span-4 sm:text-5xl">
                    {s.value}
                  </p>
                  <div className="col-span-12 sm:col-span-7">
                    <p className="font-syne text-base font-semibold text-white sm:text-lg">
                      {s.label}
                    </p>
                    <p className="mt-1 text-sm text-white/55">
                      {s.detail}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
