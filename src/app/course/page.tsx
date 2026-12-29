import type { Metadata } from "next";

import { ContinueButton } from "@/components/continue-button";
import { CourseProgress } from "@/components/course-progress";
import { PageHead } from "@/components/page-head";
import { Photo } from "@/components/photo";
import { StageLessons } from "@/components/stage-list";
import { LESSONS, TOTAL_HOURS } from "@/content";
import { stagePhoto } from "@/lib/lesson-photos";
import { OUTLINE } from "@/lib/outline";

export const metadata: Metadata = { title: "The course" };

export default function Page() {
  return (
    <div className="wrap">
      <div className="grid items-end gap-x-16 lg:grid-cols-[5fr_7fr]">
        <PageHead title="The course">
          <p>{LESSONS.length} lessons in {OUTLINE.length} stages, about {TOTAL_HOURS} hours. Go in order, or open the one you need.</p>
        </PageHead>
        <div className="grid gap-6 pb-10">
          <div><ContinueButton outline={OUTLINE} /></div>
          <CourseProgress outline={OUTLINE} />
        </div>
      </div>
      <ol className="mt-6 grid gap-16 lg:gap-24">
        {OUTLINE.map((stage, i) => (
          <li key={stage.id} id={stage.id} className="grid scroll-mt-24 gap-x-16 gap-y-6 lg:grid-cols-[5fr_7fr]">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <Photo id={stagePhoto(i)} eager={i === 0} sizes="(min-width: 1024px) 38vw, 100vw" className="aspect-[3/2] w-full" />
              <h2 className="title-md mt-5">{i + 1}. {stage.title}</h2>
              <p className="text-soft mt-3 max-w-[42ch]">{stage.goal}</p>
            </div>
            <StageLessons lessons={stage.lessons} />
          </li>
        ))}
      </ol>
    </div>
  );
}
