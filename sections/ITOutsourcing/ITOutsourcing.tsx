import Link from "next/link";
import {
  itOutsourcingPackages,
  itOutsourcingSection,
  type ITOutsourcingPackage,
} from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

function FeatureArrow({ featured }: { featured: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={cn(
        "mt-0.5 shrink-0",
        featured ? "text-signal-soft" : "text-signal",
      )}
    >
      <path
        d="M3 8h10m0 0-3.5-3.5M13 8l-3.5 3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PackagePricePill({
  pkg,
  className,
}: {
  pkg: ITOutsourcingPackage;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex w-full items-stretch overflow-hidden rounded-xl border sm:w-auto",
        pkg.featured
          ? "border-scene-line-strong"
          : "border-line",
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-1 flex-col items-center justify-center px-5 py-2.5 text-center sm:min-w-[9.5rem] sm:flex-initial",
          pkg.featured
            ? "bg-signal text-white"
            : "bg-ink text-paper",
        )}
      >
        <div className="flex items-baseline gap-1 font-display leading-none">
          <span className="text-base font-bold tracking-tight sm:text-lg">
            {pkg.price}
          </span>
          <span
            className={cn(
              "text-xs font-medium",
              pkg.featured ? "text-white/85" : "text-paper-dim",
            )}
          >
            {pkg.currency}
          </span>
        </div>
        <span
          className={cn(
            "mt-0.5 text-[11px] leading-none",
            pkg.featured ? "text-white/80" : "text-paper-faint",
          )}
        >
          {pkg.period}
        </span>
      </div>

      <Link
        href={`/contact?package=${pkg.id}`}
        aria-label={`Get ${pkg.name}`}
        className={cn(
          "inline-flex min-w-[5.5rem] items-center justify-center px-6 py-2.5 font-display text-xs font-bold uppercase tracking-[0.16em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-signal",
          pkg.featured
            ? "bg-scene-paper text-scene-void hover:bg-white"
            : "bg-signal text-on-signal hover:bg-signal-soft",
        )}
      >
        {itOutsourcingSection.ctaLabel}
      </Link>
    </div>
  );
}

function PackageTitle({ name, featured }: { name: string; featured: boolean }) {
  const [tier, suffix] = name.split(" ");
  return (
    <h3
      className={cn(
        "font-display text-xl font-bold uppercase leading-[1.15] tracking-tight sm:text-2xl",
        featured ? "text-scene-paper" : "text-paper",
      )}
    >
      <span className="block">{tier}</span>
      {suffix ? <span className="block">{suffix}</span> : null}
    </h3>
  );
}

export function ITOutsourcing() {
  const [basicPkg, standardPkg, premiumPkg] = itOutsourcingPackages;

  return (
    <section
      id="it-outsourcing"
      className="relative z-10 border-t border-line bg-void py-24 md:py-32"
    >
      <div className="container-edge">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading
            eyebrow={itOutsourcingSection.eyebrow}
            title={itOutsourcingSection.title}
            description={itOutsourcingSection.description}
          />
          <Reveal delay={0.12} className="hidden shrink-0 md:block">
            <svg
              width="36"
              height="36"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
              className="text-signal"
            >
              <path
                d="M27 9 9 27m0 0h13M9 27V14"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Reveal>
        </div>

        <div className="mt-12 space-y-6 md:mt-14">
          {/* Top wide card — Basic Package */}
          <Reveal>
            <article className="rounded-2xl border border-line bg-surface p-6 shadow-[0_8px_30px_-16px_rgba(10,14,23,0.12)] sm:p-8 lg:p-10 dark:shadow-[0_12px_36px_-16px_rgba(0,0,0,0.45)]">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <PackageTitle name={basicPkg.name} featured={basicPkg.featured} />
                <PackagePricePill pkg={basicPkg} />
              </div>

              <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {basicPkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <FeatureArrow featured={false} />
                    <span className="text-sm leading-relaxed text-paper-dim sm:text-[15px]">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* Bottom 2-column row — Standard & Premium Packages */}
          <div className="grid gap-6 md:grid-cols-2">
            {[standardPkg, premiumPkg].map((pkg, idx) => (
              <Reveal key={pkg.id} delay={0.05 * (idx + 1)} className="h-full">
                <article
                  className={cn(
                    "flex h-full flex-col rounded-2xl border p-6 sm:p-8 lg:p-10",
                    pkg.featured
                      ? "border-signal/35 bg-scene-void text-scene-paper shadow-[0_16px_44px_-16px_rgba(37,99,235,0.28)]"
                      : "border-line bg-surface text-paper shadow-[0_8px_30px_-16px_rgba(10,14,23,0.12)] dark:shadow-[0_12px_36px_-16px_rgba(0,0,0,0.45)]",
                  )}
                >
                  <PackageTitle name={pkg.name} featured={pkg.featured} />

                  <ul className="mt-7 flex-1 space-y-4">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <FeatureArrow featured={pkg.featured} />
                        <span
                          className={cn(
                            "text-sm leading-relaxed sm:text-[15px]",
                            pkg.featured ? "text-scene-paper-dim" : "text-paper-dim",
                          )}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-2">
                    <PackagePricePill pkg={pkg} className="sm:w-full [&>div]:flex-1 [&>a]:flex-1" />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
