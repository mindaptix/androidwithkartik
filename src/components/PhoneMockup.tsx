"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

export function PhoneMockup({
  title,
  subtitle,
  screenshotSrc,
  className,
}: {
  title: string;
  subtitle?: string;
  screenshotSrc?: string;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();

  return (
    <div className={cn("relative", className)}>
      <div className="absolute -inset-6 rounded-[40px] bg-[radial-gradient(circle_at_35%_20%,rgba(61,220,132,0.35),transparent_55%),radial-gradient(circle_at_80%_85%,rgba(61,220,132,0.18),transparent_60%)] blur-xl" />
      <div className="relative mx-auto w-[260px] rounded-[36px] bg-[#0f1115] p-3 shadow-[0_24px_90px_rgba(0,0,0,0.45)] ring-1 ring-white/10">
        <div className="rounded-[30px] bg-black/60 ring-1 ring-white/10">
          <div className="relative aspect-[9/19] overflow-hidden rounded-[30px]">
            {screenshotSrc ? (
              <Image
                src={screenshotSrc}
                alt={`${title} app screenshot`}
                fill
                sizes="260px"
                className="object-cover"
              />
            ) : (
              <>
                <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/5 to-[rgba(61,220,132,0.14)]" />
                {!reduced ? (
                  <div className="phone-ui-screens" aria-hidden>
                    <div className="screen-a">
                      <div className="p-4">
                        <div className="h-3 w-28 rounded-full bg-white/15" />
                        <div className="mt-3 grid grid-cols-2 gap-2">
                          <div className="h-14 rounded-2xl bg-white/10" />
                          <div className="h-14 rounded-2xl bg-white/10" />
                        </div>
                        <div className="mt-3 h-24 rounded-2xl bg-white/10" />
                      </div>
                    </div>
                    <div className="screen-b">
                      <div className="p-4">
                        <div className="h-3 w-36 rounded-full bg-white/15" />
                        <div className="mt-3 h-20 rounded-2xl bg-white/10" />
                        <div className="mt-3 grid grid-cols-3 gap-2">
                          <div className="h-12 rounded-2xl bg-white/10" />
                          <div className="h-12 rounded-2xl bg-white/10" />
                          <div className="h-12 rounded-2xl bg-white/10" />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </>
            )}
            <div className="absolute inset-x-0 top-0 flex justify-center pt-3">
              <div className="h-5 w-24 rounded-full bg-black/45 ring-1 ring-white/10" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5">
              <div className="rounded-2xl bg-black/45 p-4 ring-1 ring-white/10 backdrop-blur">
                <p className="font-display text-sm font-semibold text-white">{title}</p>
                {subtitle ? (
                  <p className="mt-1 text-xs font-medium text-white/65">{subtitle}</p>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
