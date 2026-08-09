import { MediaFrame } from "@/components/MediaFrame";
import { SiteNav } from "@/components/SiteNav";
import { WorkCard } from "@/components/WorkCard";
import { getFeaturedWork, works } from "@/lib/works";
import Image from "next/image";

export default function Home() {
  const featured = getFeaturedWork();

  return (
    <main className="min-h-dvh">
      <SiteNav />

      <section className="mx-auto flex min-h-dvh max-w-7xl flex-col justify-center px-5 pb-16 pt-28 sm:px-8 lg:px-10">
        <div className="fade-up mx-auto w-full max-w-5xl">
          <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[0.68rem] uppercase tracking-[0.34em] text-white/42">
                AI VibeCoding 作品集
              </p>
              <h1 className="mt-5 max-w-3xl text-4xl font-light leading-tight text-white sm:text-6xl lg:text-7xl">
                以生成之术，写一点安静的影像。
              </h1>
            </div>
            <p className="max-w-xs text-sm leading-7 text-white/56">
              收录 AI 辅助完成的短片、Skill、分镜、提示词修订与创作流痕。
            </p>
          </div>

          {featured.video ? (
            <MediaFrame
              src={featured.video}
              poster={featured.cover}
              title={featured.title}
              autoPlay
            />
          ) : (
            <div className="relative aspect-video overflow-hidden border border-white/[0.12] bg-white/[0.025]">
              <Image
                src={featured.cover}
                alt={`${featured.title} cover`}
                fill
                priority
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-cover"
              />
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3 text-sm text-white/52 sm:flex-row sm:items-center sm:justify-between">
            <p>{featured.title}</p>
            <p className="max-w-md leading-7">
              {featured.format ? `${featured.format} · ` : ""}
              {featured.description}
            </p>
          </div>
        </div>
      </section>

      <section id="works" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <div className="fade-up mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[0.68rem] uppercase tracking-[0.34em] text-white/40">藏品选</p>
            <h2 className="mt-4 text-3xl font-light text-white sm:text-5xl">作品</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/54">
            从影像到可复用的 Codex Skill，记录作品本身，也保留它如何被构思、校验与发布。
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((work, index) => (
            <WorkCard key={work.slug} work={work} index={index} />
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <div className="max-w-3xl border-t border-white/[0.1] pt-12">
          <p className="text-[0.68rem] uppercase tracking-[0.34em] text-white/40">自序</p>
          <p className="mt-6 text-2xl font-light leading-relaxed text-white/82 sm:text-4xl">
            我把 AI 生成视作一间小小的书斋：意念、分镜、提示词、成片、核验与归档，
            都在这里慢慢留下痕迹。
          </p>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-5 pb-24 pt-20 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 border-t border-white/[0.1] pt-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[0.68rem] uppercase tracking-[0.34em] text-white/40">投书</p>
            <h2 className="mt-4 text-3xl font-light text-white sm:text-5xl">若有回响，寄来便好。</h2>
          </div>
          <a
            href="mailto:hello@example.com"
            className="w-fit text-sm text-white/62 underline decoration-white/20 underline-offset-8 transition-colors duration-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-white/50"
          >
            hello@example.com
          </a>
        </div>
      </section>
    </main>
  );
}
