import { Clock, MessageCircleQuestion, Play, TriangleAlert } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BackButton } from "@/components/back-button";
import { CourseNav } from "@/components/course-nav";
import { CycleGuide } from "@/components/cycle-guide";
import { Disclosure } from "@/components/disclosure";
import { FinishLesson } from "@/components/finish-lesson";
import { Flower } from "@/components/flower";
import { PageToc } from "@/components/page-toc";
import { Photo } from "@/components/photo";
import { Cites, References, Rich } from "@/components/rich";
import { VideoPlayer } from "@/components/video-player";
import { LESSONS, findLesson } from "@/content";
import { PHASES } from "@/content/cycle";
import type { SourceId } from "@/content/sources";
import type { Lesson } from "@/content/types";
import { CONDITIONS } from "@/content/facts";
import videoData from "@/content/videos.json";
import { lessonPhoto } from "@/lib/lesson-photos";
import { OUTLINE } from "@/lib/outline";

const VIDEOS: Record<string, { title: string; channel: string; seconds: number; lang?: string }> = videoData;

export const dynamicParams = false;

export function generateStaticParams() {
  return LESSONS.map(({ lesson }) => ({ slug: lesson.slug }));
}

export async function generateMetadata({ params }: PageProps<"/learn/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lesson = LESSONS[findLesson(slug)]?.lesson;
  return lesson ? { title: lesson.title, description: lesson.summary } : {};
}

/** References are numbered in the order the lesson first mentions them. */
function referenceOrder(l: Lesson): SourceId[] {
  const cited = [...(l.visual ? PHASES : []), ...l.concepts, ...(l.table ? [l.table] : []), ...l.ethiopia, ...l.faq, ...l.expert];
  return [...new Set(cited.flatMap((c) => c.s ?? []))];
}

const SECTIONS = [
  ["short", "The short answer"],
  ["ideas", "Key facts"],
  ["ethiopia", "On the Ethiopian table"],
  ["faq", "Questions and answers"],
  ["expert", "Expert level"],
  ["watch", "Watch"],
  ["references", "References"],
] as const;

export default async function LessonPage({ params }: PageProps<"/learn/[slug]">) {
  const { slug } = await params;
  const index = findLesson(slug);
  if (index < 0) notFound();
  const { lesson: l, stage, stageIndex, number } = LESSONS[index];
  const next = LESSONS[index + 1]?.lesson;
  const refs = referenceOrder(l);
  const condition = CONDITIONS.find((c) => c.lessons.includes(slug) && stage.id === LESSONS[findLesson("diabetes")].stage.id);
  const nav = <CourseNav outline={OUTLINE} current={slug} />;
  const h2 = "title-md mb-6";
  const [lead, ...rest] = l.model;

  return (
    <div className="wrap grid gap-x-12 lg:grid-cols-[16.5rem_minmax(0,1fr)] xl:grid-cols-[16.5rem_minmax(0,1fr)_11rem] xl:gap-x-16">
      <aside className="hidden lg:block">
        <nav aria-label="Lessons" className="sticky top-16 -ml-2 max-h-[calc(100dvh-4rem)] overflow-y-auto py-8 pr-1">{nav}</nav>
      </aside>
      <details className="panel mt-4 px-3 lg:hidden">
        <summary className="flex min-h-11 items-center px-2 font-medium">All lessons</summary>
        <nav aria-label="Lessons" className="pb-3">{nav}</nav>
      </details>

      <article className="max-w-[45rem] min-w-0 pt-8 text-[1.0625rem] leading-[1.7] [&>section]:mt-16 lg:[&>section]:mt-20">
        <header>
          <div className="mb-6"><BackButton href="/course">Back to the course</BackButton></div>
          <Photo id={lessonPhoto(slug, stageIndex)} eager decorative sizes="(min-width: 768px) 720px, 100vw" className="aspect-[2/1] w-full sm:aspect-[5/2]" />
          <p className="text-muted mt-8 text-[0.9375rem]">Lesson {number} of {LESSONS.length} in {stage.title}</p>
          <h1 className="title-lg mt-2">{l.title}</h1>
          <p className="text-soft mt-4 text-xl leading-normal">{l.summary}</p>
          <ul className="text-soft mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
            <li className="flex items-center gap-2"><Clock className="text-muted size-4" strokeWidth={1.75} aria-hidden />About {l.hours} hours</li>
            <li className="flex items-center gap-2"><Play className="text-muted size-4" strokeWidth={1.75} aria-hidden />{l.videos.length} videos</li>
            <li className="flex items-center gap-2"><MessageCircleQuestion className="text-muted size-4" strokeWidth={1.75} aria-hidden />{l.faq.length} questions answered</li>
          </ul>
        </header>

        <section id="short">
          <h2 className={h2}>The short answer</h2>
          <p className="text-[1.375rem] leading-normal"><Rich text={lead} /></p>
          <div className="text-soft mt-4 grid gap-3">
            {rest.map((m) => <p key={m}><Rich text={m} /></p>)}
          </div>
          {l.visual === "cycle" && (
            <div className="mt-8">
              <CycleGuide />
              <p className="text-muted mt-3 text-[0.9375rem]">Sources for the guide:<Cites ids={[...new Set(PHASES.flatMap((p) => p.s))]} order={refs} /></p>
            </div>
          )}
        </section>

        <section id="ideas">
          <h2 className={h2}>Key facts</h2>
          <dl className="border-b">
            {l.concepts.map((c) => (
              <div key={c.title} className="grid gap-x-8 gap-y-1.5 border-t py-5 sm:grid-cols-[10.5rem_1fr]">
                <dt className="leading-normal font-medium">{c.title}</dt>
                <dd className="text-soft"><Rich text={c.text} /><Cites ids={c.s} order={refs} /></dd>
              </div>
            ))}
          </dl>
          {l.table && (
            <div className="panel mt-10 overflow-x-auto" tabIndex={0} role="region" aria-label={l.table.caption}>
              <table className="w-full min-w-[32rem] text-left text-[0.9375rem] tabular-nums">
                <caption className="px-5 pt-5 pb-3 text-left text-base font-medium">
                  {l.table.caption}<Cites ids={l.table.s} order={refs} />
                </caption>
                <thead>
                  <tr>{l.table.head.map((h) => <th key={h} scope="col" className="text-muted border-b py-2.5 pr-4 font-normal first:pl-5 last:pr-5">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {l.table.rows.map((r) => (
                    <tr key={r[0]} className="border-b last:border-b-0">
                      {r.map((c, i) => i === 0 ? <th key={i} scope="row" className="py-3 pr-4 pl-5 font-medium">{c}</th> : <td key={i} className="text-soft py-3 pr-4 last:pr-5">{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section id="ethiopia" className="bg-leaf-wash rounded-2xl p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <Flower filled={Array(6).fill(true)} className="size-9 shrink-0" />
            <h2 className="title-md">On the Ethiopian table</h2>
          </div>
          <ul className="grid gap-5">
            {l.ethiopia.map((e) => <li key={e.text}><Rich text={e.text} /><Cites ids={e.s} order={refs} /></li>)}
          </ul>
          {condition && <p className="mt-6"><Link href={`/facts/${condition.slug}`} className="btn btn-quiet">Numbers, studies and open questions</Link></p>}
          {slug === "weight-management" && (
            <p className="mt-6 flex flex-wrap gap-3">
              <Link href="/weight/lose" className="btn">Guide to losing</Link>
              <Link href="/weight/gain" className="btn btn-quiet">Guide to gaining</Link>
            </p>
          )}
        </section>

        <section id="faq">
          <h2 className={h2}>Questions and answers</h2>
          <div className="border-b">
            {l.faq.map((f, i) => <Disclosure key={f.q} title={f.q} open={i === 0}><Rich text={f.a} /><Cites ids={f.s} order={refs} /></Disclosure>)}
          </div>
        </section>

        <section id="expert">
          <h2 className="title-md">Expert level</h2>
          <p className="text-soft mt-2 mb-6">Mechanisms, cut-offs and arguments. Open what you need.</p>
          <div className="border-b">
            {l.expert.map((c) => <Disclosure key={c.title} title={c.title}><Rich text={c.text} /><Cites ids={c.s} order={refs} /></Disclosure>)}
          </div>
        </section>

        {l.care && (
          <section className="panel flex gap-4 p-6">
            <TriangleAlert className="text-bad mt-1 size-5 shrink-0" strokeWidth={1.75} aria-hidden />
            <div>
              <h2 className="text-lg">Stay safe</h2>
              <p className="text-soft mt-1.5">{l.care}</p>
            </div>
          </section>
        )}

        <section id="watch">
          <h2 className={h2}>Watch</h2>
          <ol className="grid gap-10">
            {l.videos.map((v, i) => {
              const m = VIDEOS[v.id];
              return <VideoPlayer key={v.id} id={v.id} title={m.title} channel={m.channel} seconds={m.seconds} amharic={m.lang === "am"} note={v.note} featured={i === 0} />;
            })}
          </ol>
        </section>

        <section aria-label="Finish the lesson">
          <FinishLesson key={slug} slug={slug} next={next ? { slug: next.slug, title: next.title } : null} />
        </section>

        <section id="references">
          <h2 className={h2}>References</h2>
          <References ids={refs} />
        </section>
      </article>

      <aside className="hidden xl:block">
        <nav aria-label="On this page" className="sticky top-16 py-9 text-[0.9375rem]">
          <p className="mb-3 font-medium">On this page</p>
          <PageToc sections={SECTIONS} />
        </nav>
      </aside>
    </div>
  );
}
