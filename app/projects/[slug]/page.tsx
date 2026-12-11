import { existsSync } from "node:fs";
import { join } from "node:path";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { projects } from "../../portfolio-data";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  return { title: `${project.title} | Victor Anyadiegwu`, description: project.description };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  const hasPreview = existsSync(join(process.cwd(), "public", project.image.src));

  return (
    <main className="min-h-screen bg-white px-5 py-16 text-slate-950 sm:px-8 dark:bg-slate-950 dark:text-white">
      <article className="mx-auto max-w-3xl">
        <Link href="/#portfolio" className="font-semibold text-violet-700 underline underline-offset-4 dark:text-violet-300">
          Back to selected projects
        </Link>

        <header className="mt-8">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{project.title}</h1>
          <p className="mt-4 text-lg leading-8 text-slate-700 dark:text-slate-300">{project.description}</p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 font-semibold text-violet-700 underline underline-offset-4 dark:text-violet-300">
            <a href={project.repositoryUrl}>Source</a>
            {project.liveUrl && <a href={project.liveUrl}>Live demo</a>}
            {project.requirements && <a href="#requirements">View requirements</a>}
            {project.prdUrl && <a href={project.prdUrl}>Download PRD</a>}
          </div>
        </header>

        {hasPreview && (
          <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-900">
            <Image src={project.image.src} alt={project.image.alt} fill sizes="(min-width: 800px) 768px, 100vw" className="object-contain" />
          </div>
        )}

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Why I built it</h2>
          <p className="mt-3 leading-7 text-slate-700 dark:text-slate-300">{project.context}</p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold">What I built</h2>
          <ul className="mt-3 list-disc space-y-3 pl-5 leading-7 text-slate-700 dark:text-slate-300">
            {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        </section>

        {project.requirements && (
          <section id="requirements" className="mt-10 scroll-mt-8">
            <h2 className="text-2xl font-bold">Product requirements</h2>
            <p className="mt-3 leading-7 text-slate-700 dark:text-slate-300">
              {project.requirements.summary}
            </p>
            <ul className="mt-3 list-disc space-y-3 pl-5 leading-7 text-slate-700 dark:text-slate-300">
              {project.requirements.priorities.map((priority) => (
                <li key={priority}>{priority}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Technologies</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <li key={technology} className="rounded-full bg-violet-50 px-3 py-1 text-sm font-semibold text-violet-800 dark:bg-violet-400/10 dark:text-violet-200">
                {technology}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
