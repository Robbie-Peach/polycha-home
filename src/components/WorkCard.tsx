"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import type { Work } from "@/lib/works";

type WorkCardProps = {
  work: Work;
  index: number;
};

export function WorkCard({ work, index }: WorkCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <Link
      href={`/works/${work.slug}`}
      className="group block focus:outline-none focus:ring-1 focus:ring-white/60"
      style={{ animationDelay: `${Math.min(index * 90, 360)}ms` }}
    >
      <article className="fade-up h-full border border-white/[0.1] bg-white/[0.025] p-3 transition duration-500 ease-out hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.045]">
        <div className="relative aspect-[4/3] overflow-hidden bg-white/[0.035]">
          {!imageError ? (
            <Image
              src={work.cover}
              alt={`${work.title} cover`}
              className="h-full w-full object-cover opacity-82 grayscale-[12%] transition duration-700 group-hover:scale-[1.025] group-hover:opacity-100 group-hover:grayscale-0"
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              loading="lazy"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_35%_30%,rgba(236,72,153,0.24),transparent_34%),radial-gradient(circle_at_72%_62%,rgba(34,211,238,0.16),transparent_32%),#09090b] px-6 text-center">
              <span className="text-xs uppercase tracking-[0.28em] text-white/48">Image placeholder</span>
            </div>
          )}
        </div>
        <div className="px-1 pb-2 pt-5">
          <p className="text-[0.65rem] uppercase tracking-[0.28em] text-white/36">
            {work.eyebrow ?? (work.kind === "skill" ? "Codex Skill" : "影像手札")}
          </p>
          <h3 className="mt-3 text-xl font-light text-white">{work.title}</h3>
          <p className="mt-3 text-sm leading-7 text-white/58">{work.description}</p>
        </div>
      </article>
    </Link>
  );
}
