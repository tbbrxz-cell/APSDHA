import Image from "next/image";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  className?: string;
}

export default function PageHero({
  title,
  subtitle,
  backgroundImage,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-white/10 bg-[#0A0C0A] backdrop-blur-sm",
        className
      )}
    >
      {backgroundImage ? (
        <>
          <Image
            src={backgroundImage}
            alt=""
            fill
            priority
            className="object-cover opacity-30"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#0A0C0A]/70" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0C0A] via-army-dark/20 to-[#0A0C0A]" />
      )}

      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 15% 60%, rgba(26, 77, 46, 0.18) 0%, transparent 55%), radial-gradient(ellipse at 85% 20%, rgba(212, 175, 55, 0.08) 0%, transparent 45%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <div className="mb-5 h-px w-12 bg-gold/70" />
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl font-syne">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
