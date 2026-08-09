import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaFrame } from "@/components/MediaFrame";
import { SiteNav } from "@/components/SiteNav";
import { getWorkBySlug, works } from "@/lib/works";

type WorkPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return works.map((work) => ({
    slug: work.slug,
  }));
}

export async function generateMetadata({ params }: WorkPageProps) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);

  if (!work) {
    return {
      title: "Work not found",
    };
  }

  return {
    title: `${work.title} | AI VibeCoding 作品集`,
    description: work.description,
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);

  if (!work) {
    notFound();
  }

  const workflowDiagram = work.workflowDiagram ?? [];

  return (
    <main className="min-h-dvh">
      <SiteNav />
      <article className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8 lg:px-10">
        <Link
          href="/#works"
          className="fade-in inline-flex text-[0.68rem] uppercase tracking-[0.28em] text-white/46 transition-colors duration-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-white/50"
        >
          返回作品
        </Link>

        <div className="fade-up mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
          <div>
            <p className="text-[0.68rem] uppercase tracking-[0.34em] text-white/38">
              {work.eyebrow ?? "AI VibeCoding"}
            </p>
            <h1 className="mt-5 text-4xl font-light leading-tight text-white sm:text-6xl">
              {work.title}
            </h1>
          </div>
          <p className="text-base leading-8 text-white/62">{work.description}</p>
        </div>

        <div className="fade-up delay-1 mt-12">
          {work.video ? (
            <MediaFrame src={work.video} poster={work.cover} title={work.title} autoPlay controls />
          ) : (
            <div className="relative aspect-[3/2] overflow-hidden border border-white/[0.12] bg-white/[0.025] shadow-2xl shadow-black/40">
              <Image
                src={work.cover}
                alt={`${work.title} cover`}
                fill
                priority
                sizes="(min-width: 1024px) 1152px, 100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>

        {work.links && work.links.length > 0 ? (
          <div className="fade-up delay-2 mt-8 flex flex-wrap gap-3">
            {work.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={link.primary
                  ? "border border-white bg-white px-5 py-3 text-xs uppercase tracking-[0.22em] text-black transition hover:bg-white/85 focus:outline-none focus:ring-2 focus:ring-white/60"
                  : "border border-white/20 px-5 py-3 text-xs uppercase tracking-[0.22em] text-white/72 transition hover:border-white/50 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/40"}
              >
                {link.label}
              </a>
            ))}
          </div>
        ) : null}

        {work.highlights && work.highlights.length > 0 ? (
          <section className="fade-up delay-2 mt-16 border-t border-white/[0.1] pt-12">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.34em] text-white/38">Capabilities</p>
                <h2 className="mt-4 text-3xl font-light text-white sm:text-5xl">能力亮点</h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-white/52">
                把模糊表达转化为可确认的目标共识，同时保留用户修正与推翻框架的空间。
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {work.highlights.map((highlight, index) => (
                <article key={highlight.title} className="border border-white/[0.1] bg-white/[0.025] p-5">
                  <p className="text-[0.65rem] uppercase tracking-[0.28em] text-white/34">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-5 text-xl font-light text-white">{highlight.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/56">{highlight.description}</p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {work.process && work.process.length > 0 ? (
          <section className="fade-up delay-2 mt-16 border-t border-white/[0.1] pt-12">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.34em] text-white/38">
                  Workflow
                </p>
                <h2 className="mt-4 text-3xl font-light text-white sm:text-5xl">
                  {work.kind === "skill" ? "设计路径" : "成片流程"}
                </h2>
              </div>
              {work.tools && work.tools.length > 0 ? (
                <p className="max-w-md text-sm leading-7 text-white/52">
                  {work.tools.join(" / ")}
                </p>
              ) : null}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {work.process.map((step, index) => (
                <article
                  key={step.title}
                  className="border border-white/[0.1] bg-white/[0.025] p-5"
                >
                  <p className="text-[0.65rem] uppercase tracking-[0.28em] text-white/34">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-5 text-xl font-light text-white">{step.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/56">{step.description}</p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {workflowDiagram.length > 0 ? (
          <section className="fade-up delay-3 mt-16 border-t border-white/[0.1] pt-12">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.34em] text-white/38">
                  流程图
                </p>
                <h2 className="mt-4 text-3xl font-light text-white sm:text-5xl">
                  创作记忆
                </h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-white/52">
                摘录自原始 Codex Work 线程，把真实的试错、转向与交付路径压缩成一张图。
              </p>
            </div>

            <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {workflowDiagram.map((step, index) => (
                <li key={step.title} className="relative">
                  <div className="h-full border border-white/[0.1] bg-white/[0.025] p-5 transition duration-500 hover:border-white/28 hover:bg-white/[0.045]">
                    <div className="mb-6 flex items-center justify-between gap-4">
                      <span className="text-[0.65rem] uppercase tracking-[0.28em] text-white/34">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {index < workflowDiagram.length - 1 ? (
                        <span
                          aria-hidden="true"
                          className="hidden h-px flex-1 bg-gradient-to-r from-white/24 via-[var(--cyan)]/45 to-transparent xl:block"
                        />
                      ) : null}
                    </div>
                    <h3 className="text-xl font-light text-white">{step.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-white/56">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {work.storyboards && work.storyboards.length > 0 ? (
          <section className="fade-up delay-3 mt-16 border-t border-white/[0.1] pt-12">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.34em] text-white/38">
                  分镜
                </p>
                <h2 className="mt-4 text-3xl font-light text-white sm:text-5xl">
                  八幕
                </h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-white/52">
                分镜由 Codex Image Gen 生成，再带入 Google Flow，以 Veo 3.1 Fast 生成短片。
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {work.storyboards.map((frame, index) => (
                <article
                  key={frame.image}
                  className="group border border-white/[0.1] bg-white/[0.025] p-3 transition duration-500 hover:border-white/28 hover:bg-white/[0.045]"
                >
                  <div className="relative aspect-[9/16] overflow-hidden bg-white/[0.04]">
                    <Image
                      src={frame.image}
                      alt={`${frame.title} storyboard frame`}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover opacity-90 transition duration-700 group-hover:scale-[1.02] group-hover:opacity-100"
                    />
                  </div>
                  <div className="px-1 pb-2 pt-5">
                    <p className="text-[0.65rem] uppercase tracking-[0.28em] text-white/34">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 text-lg font-light text-white">{frame.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/56">
                      {frame.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        <div className="fade-up delay-3 mt-14 grid gap-8 border-t border-white/[0.1] pt-10 text-sm leading-7 text-white/54 sm:grid-cols-3">
          <p>
            <span className="block text-[0.65rem] uppercase tracking-[0.28em] text-white/34">
              日期
            </span>
            <span className="mt-3 block text-white/72">{work.date ?? "Undated"}</span>
          </p>
          <p>
            <span className="block text-[0.65rem] uppercase tracking-[0.28em] text-white/34">
              {work.kind === "skill" ? "版本" : "规格"}
            </span>
            <span className="mt-3 block text-white/72">{work.version ?? work.format ?? "Work"}</span>
          </p>
          <p>
            <span className="block text-[0.65rem] uppercase tracking-[0.28em] text-white/34">
              {work.kind === "skill" ? "形态" : "源卷"}
            </span>
            <span className="mt-3 block text-white/72">
              {work.kind === "skill" ? work.format : (work.sourceFolder ?? work.video)}
            </span>
          </p>
        </div>
      </article>
    </main>
  );
}
