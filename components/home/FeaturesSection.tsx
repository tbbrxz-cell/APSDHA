"use client";

import { motion } from "framer-motion";
import { BookOpen, Globe, Heart, Shield, Trophy, Users } from "lucide-react";
import SectionWrapper from "@/components/shared/SectionWrapper";

// Asymmetric bento: one FEATURED pillar + 5 supporting cards in an offset grid
// Deliberately not the 3-equal-card AI default.
const features = [
  {
    icon: Shield,
    title: "Discipline, in the original sense",
    description:
      "The Latin root of discipline is disciplina — 'to learn.' Our morning PT, our inspections, our silent corridors aren't theatre. They teach a child to govern their own attention long before they govern a country.",
    span: "lg:col-span-7 lg:row-span-2",
    tone: "primary",
  },
  {
    icon: BookOpen,
    title: "FBISE & Cambridge tracks",
    description:
      "Matric and SSC streams, plus a Cambridge International cohort from Grade 6 upward.",
    span: "lg:col-span-5",
  },
  {
    icon: Users,
    title: "A real, mixed cohort",
    description:
      "Children of serving officers, civilian DHA residents, and the children of our own support staff study side by side.",
    span: "lg:col-span-5",
  },
  {
    icon: Trophy,
    title: "Sport, daily — not optional",
    description:
      "Hockey, cricket, basketball, athletics. Two double-periods a week, plus house leagues on Saturdays.",
    span: "lg:col-span-5",
  },
  {
    icon: Globe,
    title: "Beyond DHA",
    description:
      "Model UN at LUMS, science olympiad in Islamabad, a German-language exchange every other summer.",
    span: "lg:col-span-7",
    tone: "secondary",
  },
  {
    icon: Heart,
    title: "A house system that means something",
    description:
      "Vertical mentoring from Grade 2 to 12. Your house captain knows your name in Year 1.",
    span: "lg:col-span-5",
  },
];

export default function FeaturesSection() {
  return (
    <SectionWrapper className="section-y">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header — left aligned, not centered */}
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow">The case for APS</p>
            <h2 className="mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              What we actually do,
              <br />
              <span className="font-display-serif italic text-gold-light">
                in plain language
              </span>
              <span className="text-gold">.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/55 lg:col-span-4 lg:text-right">
            Marketing copy is easy. Below is the school, told by what happens
            in the building between 7:30 a.m. and 2:00 p.m.
          </p>
        </div>

        {/* Asymmetric bento grid — 12-col with intentional imbalance */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[minmax(180px,auto)] lg:gap-5">
          {features.map((feature, i) => {
            const isPrimary = feature.tone === "primary";
            const isSecondary = feature.tone === "secondary";
            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`group relative col-span-1 overflow-hidden rounded-2xl border p-6 sm:p-8 ${
                  feature.span
                } ${
                  isPrimary
                    ? "border-army-light/30 bg-army-dark/30"
                    : isSecondary
                    ? "border-gold/20 bg-gold/[0.04]"
                    : "border-white/10 bg-white/[0.012] hover:border-gold/25"
                }`}
              >
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg border border-gold/30 bg-gold/10 text-gold-light">
                  <feature.icon className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <h3
                  className={`font-semibold leading-snug text-white ${
                    isPrimary ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"
                  }`}
                >
                  {feature.title}
                </h3>
                <p
                  className={`mt-3 leading-relaxed text-white/55 ${
                    isPrimary ? "text-base sm:text-lg max-w-md" : "text-sm"
                  }`}
                >
                  {feature.description}
                </p>

                {isPrimary && (
                  <div className="mt-6 flex items-center gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold/80">
                      The cornerstone
                    </span>
                    <span className="h-px flex-1 bg-gold/30" />
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
