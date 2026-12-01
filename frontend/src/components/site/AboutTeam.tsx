"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SectionHead } from "./SectionHead";

type Founder = {
  _id: string;
  name: string;
  jobTitle: string;
  imageUrl?: string;
};

function isFounder(value: unknown): value is Founder {
  return (
    typeof value === "object" &&
    value !== null &&
    "_id" in value &&
    typeof value._id === "string" &&
    "name" in value &&
    typeof value.name === "string" &&
    "jobTitle" in value &&
    typeof value.jobTitle === "string" &&
    (!("imageUrl" in value) ||
      value.imageUrl === undefined ||
      typeof value.imageUrl === "string")
  );
}

function safeImageUrl(value?: string): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? value : null;
  } catch {
    return null;
  }
}

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

/** Split titles like "Founder - Software Engineer - Fullstack Developer". */
function splitRoles(jobTitle: string): { primary: string; secondary: string[] } {
  const parts = jobTitle
    .split(/\s+[-–—]\s+/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length === 0) return { primary: "Team", secondary: [] };
  return { primary: parts[0], secondary: parts.slice(1) };
}

const gridClass =
  "grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4";

const cardClass =
  "motion-lift group relative flex flex-col overflow-hidden rounded-card border border-border bg-surface shadow-sm";

function StateMessage({ children }: { children: React.ReactNode }) {
  return (
    <p
      role="status"
      className="mx-auto max-w-md rounded-card border border-dashed border-border bg-surface px-6 py-10 text-center text-sm text-ink-subtle"
    >
      {children}
    </p>
  );
}

function SkeletonGrid() {
  return (
    <ul aria-hidden="true" className={gridClass}>
      {Array.from({ length: 4 }).map((_, i) => (
        <li key={i} className={cardClass}>
          <div className="aspect-[4/5] w-full animate-pulse bg-chip" />
          <div className="grid gap-2 border-t border-border p-5">
            <div className="h-3 w-1/3 animate-pulse rounded bg-chip" />
            <div className="h-5 w-3/4 animate-pulse rounded bg-chip" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-chip" />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function AboutTeam() {
  const [founders, setFounders] = useState<Founder[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;

    fetch("/api/founders", { headers: { Accept: "application/json" } })
      .then(async (response) => {
        const body: unknown = await response.json().catch(() => null);
        if (!response.ok) {
          throw new Error(`Team request failed (${response.status}).`);
        }
        if (!Array.isArray(body) || !body.every(isFounder)) {
          throw new Error("Team returned an unexpected response.");
        }
        return body;
      })
      .then((data) => {
        if (active) setFounders(data);
      })
      .catch((error: unknown) => {
        console.error("Unable to load About page team:", error);
        if (active) setFailed(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="section bg-chip" aria-labelledby="about-team-heading">
      <div className="container-page">
        <div id="about-team-heading">
          <SectionHead
            eyebrow="The team"
            title="Engineers in Kigali."
            lead="The people behind the work."
          />
        </div>

        <div className="mt-10 sm:mt-12" aria-busy={loading}>
          {loading ? (
            <>
              <span className="sr-only" role="status">
                Loading team…
              </span>
              <SkeletonGrid />
            </>
          ) : failed ? (
            <StateMessage>
              Team information is temporarily unavailable.
            </StateMessage>
          ) : founders.length === 0 ? (
            <StateMessage>Team profiles will appear here soon.</StateMessage>
          ) : (
            <ul data-reveal-group className={gridClass}>
              {founders.map((founder) => {
                const imageUrl = safeImageUrl(founder.imageUrl);
                const roles = splitRoles(founder.jobTitle);
                return (
                  <li key={founder._id} className={cardClass}>
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-chip">
                      {imageUrl ? (
                        <Image
                          src={imageUrl}
                          alt={founder.name}
                          fill
                          unoptimized
                          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="grid h-full w-full place-items-center bg-gradient-to-br from-chip via-surface to-border font-display text-4xl font-semibold uppercase tracking-[0.12em] text-navy/50"
                        >
                          {initialsOf(founder.name)}
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/25 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none" />
                    </div>

                    <div className="flex flex-1 flex-col gap-1.5 border-t border-border p-5">
                      <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-teal-text">
                        {roles.primary}
                      </span>
                      <h3 className="text-[1.125rem] font-semibold leading-snug">
                        {founder.name}
                      </h3>
                      {roles.secondary.length > 0 ? (
                        <p className="text-sm leading-snug text-ink-subtle">
                          {roles.secondary.join(" · ")}
                        </p>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
