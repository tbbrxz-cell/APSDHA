import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import SectionWrapper from "@/components/shared/SectionWrapper";
import AdmissionsTimeline from "@/components/admissions/AdmissionsTimeline";
import InquiryForm from "@/components/admissions/InquiryForm";
import { Card, CardContent } from "@/components/ui/card";
import { createPageMetadata } from "@/lib/metadata";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = createPageMetadata({
  title: "Admissions",
  description:
    "Apply to Army Public School (APS) Girls & Boys DHA. View the admissions process, eligibility requirements, and submit an inquiry.",
  path: "/admissions",
});

const eligibility = [
  "Age-appropriate for the grade level applied (as per school policy)",
  "Successful completion of previous grade with passing marks",
  "Valid birth certificate and school leaving certificate (if applicable)",
  "Medical fitness certificate from a registered practitioner",
  "Parent/guardian CNIC and recent passport-size photographs",
  "Completion of entrance assessment and interview process",
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        title="Admissions"
        subtitle="Join the APS DHA community — where we combine discipline with strong academic standards to help every student succeed."
      />

      <SectionWrapper className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">How to apply</p>
            <h2 className="mt-3 text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl font-syne">
              Admissions process
            </h2>
            <p className="mt-4 text-base text-white/65 sm:text-lg leading-relaxed">
              Follow these steps to enrol your child at Army Public School
              Girls & Boys DHA. Our admissions team is here to guide you at
              every stage.
            </p>
          </div>

          <AdmissionsTimeline />
        </div>
      </SectionWrapper>

      <SectionWrapper className="border-y border-white/10 bg-[#0A0C0A]/50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="eyebrow">Requirements</p>
              <h2 className="mt-3 text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl font-syne">
                Eligibility
              </h2>
              <p className="mt-4 text-base text-white/65 leading-relaxed">
                Applicants must meet the following criteria. Additional
                requirements may apply for specific grade levels.
              </p>

              <ul className="mt-8 space-y-4">
                {eligibility.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold-light"
                      strokeWidth={1.5}
                    />
                    <span className="text-sm text-white/70 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <Card className="bento-card border-gold/15">
              <CardContent className="p-6 sm:p-10">
                <p className="eyebrow">Get in touch</p>
                <h3 className="mt-3 text-2xl font-bold text-white font-syne tracking-tight">
                  Inquiry form
                </h3>
                <p className="mt-3 text-sm text-white/65 leading-relaxed mb-8">
                  Submit your details and our admissions office will respond
                  within 2–3 working days.
                </p>
                <InquiryForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
