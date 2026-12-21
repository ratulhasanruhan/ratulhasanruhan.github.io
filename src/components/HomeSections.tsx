"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play, Trophy } from "lucide-react";
import { projects, skillGroups } from "@/data/catalog";

const selectedWork = [
  { slug: "ojogor", cover: "ojogor", description: "Write programs in Bangla." },
  { slug: "ishara", cover: "ishara", description: "Translate Bangla sign language in real time." },
  { slug: "emerge-ai", cover: "emerge", description: "Build wellness habits with an AI pet." },
];

type FeaturedWorkProps = {
  onOpenAll: () => void;
  onAwards: () => void;
  onTryOjogor: () => void;
};

export function FeaturedWork({ onOpenAll, onAwards, onTryOjogor }: FeaturedWorkProps) {
  return (
    <section id="featured" className="featured-section" aria-labelledby="featured-title">
      <div className="featured-heading">
        <h2 id="featured-title">Selected work</h2>
        <button type="button" onClick={onOpenAll}>
          All projects <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="featured-grid">
        {selectedWork.map(({ slug, cover, description }) => {
          const project = projects.find((entry) => entry.slug === slug);
          if (!project) return null;
          return (
            <article className="featured-project" key={slug}>
              <Link href={`/projects/${slug}/`} className="feature-card" prefetch={false}>
                <div className="feature-media">
                  <Image src={`/assets/images/portfolio/${cover}.webp`} alt="" width={800} height={500} />
                </div>
                <h3>{project.title} <ArrowUpRight size={21} aria-hidden="true" /></h3>
                <p>{description}</p>
              </Link>
              {slug === "ojogor" && (
                <button className="try-ojogor" type="button" aria-label="Try Ojogor" aria-haspopup="dialog" onClick={onTryOjogor}>
                  <Play size={13} fill="currentColor" aria-hidden="true" />
                  <span>Try<span className="demo-name"> Ojogor</span></span>
                </button>
              )}
            </article>
          );
        })}
      </div>
      <div className="recognition">
        <Trophy size={23} aria-hidden="true" />
        <Link href="/awards/bangladesh-ict-innovation-award-2025/">Bangladesh ICT &amp; Innovation Award 2025</Link>
        <Link href="/awards/coding-fest-2026-1st-place/">Coding Fest 2026 · 1st place</Link>
        <button type="button" onClick={onAwards}>All awards <ArrowRight size={17} aria-hidden="true" /></button>
      </div>
    </section>
  );
}

const marqueeTerms = Array.from(
  new Set([
    ...skillGroups.flatMap((group) => group.technologies),
    "Dart",
    "Compilers",
    "Systems research",
    "Accessibility",
  ]),
).slice(0, 20);

export function SkillMarquee() {
  return (
    <section className="skill-marquee" aria-label="Tools and disciplines">
      <ul className="skill-marquee-list">
        {marqueeTerms.map((term) => (
          <li key={term}>{term}</li>
        ))}
      </ul>
      <ul className="skill-marquee-list" aria-hidden="true">
        {marqueeTerms.map((term) => (
          <li key={term}>{term}</li>
        ))}
      </ul>
    </section>
  );
}
