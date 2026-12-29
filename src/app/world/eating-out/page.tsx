import type { Metadata } from "next";

import { Amounts, Items } from "@/components/meals";
import { PageHead } from "@/components/page-head";
import { Photo } from "@/components/photo";
import { Cites, References, Rich } from "@/components/rich";
import { VideoPlayer } from "@/components/video-player";
import videos from "@/content/videos.json";
import { CUISINES, OUT_RULES, OUT_VIDEO, SWAPS } from "@/content/world";

export const metadata: Metadata = { title: "Eating out", description: "What to order in eight kinds of restaurant, and how much energy a restaurant meal really holds." };

export default function Page() {
  const refs = [...new Set(OUT_RULES.flatMap((r) => r.s ?? []).concat("usda-sr"))];
  const split = "grid gap-x-16 gap-y-6 lg:grid-cols-[4fr_8fr]";
  const video = videos[OUT_VIDEO.id as keyof typeof videos];
  return (
    <div className="wrap [&>section]:mt-20">
      <PageHead title="Eating out">
        <p>Enjoy it. A few choices decide whether it is a meal or a day&apos;s worth of energy.</p>
      </PageHead>

      <section className="mt-0! grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
        <ol className="border-b">
          {OUT_RULES.map((r, i) => (
            <li key={r.text} className="grid grid-cols-[2rem_1fr] border-t py-4">
              <span className="text-leaf font-medium tabular-nums">{i + 1}</span>
              <span><Rich text={r.text} /><Cites ids={r.s} order={refs} /></span>
            </li>
          ))}
        </ol>
        <Photo id="mezze" eager sizes="(min-width: 1024px) 48vw, 100vw" className="aspect-[4/3] w-full" />
      </section>

      <section id="menus">
        <h2 className="title-md mb-6">What to order</h2>
        <ul className="grid gap-x-16 border-b md:grid-cols-2">
          {CUISINES.map((c) => (
            <li key={c.name} className="border-t py-5">
              <h3 className="text-lg">{c.name}</h3>
              <p className="mt-1.5"><span className="text-leaf font-medium">More often:</span> {c.more}</p>
              <p className="text-soft mt-1"><span className="font-medium">Now and then:</span> {c.less}</p>
              <p className="text-soft mt-1">{c.tip}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="swaps" className={split}>
        <div>
          <h2 className="title-md">Same place, lighter plate</h2>
          <p className="text-soft mt-3">Counted from standard recipes.<Cites ids={["usda-sr"]} order={refs} /> Restaurants vary a lot, even for the same dish.</p>
        </div>
        <ul className="border-b">
          {SWAPS.map((s) => (
            <li key={s.name} className="border-t py-5">
              <h3 className="text-lg">{s.name}</h3>
              <div className="mt-2 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                <p className="text-soft"><span className="block"><Amounts items={s.from} /></span><span className="text-[0.9375rem]"><Items items={s.from} /></span></p>
                <p><span className="text-leaf block font-medium"><Amounts items={s.to} /></span><span className="text-soft text-[0.9375rem]"><Items items={s.to} /></span></p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={split}>
        <h2 className="title-md">Watch</h2>
        <ol><VideoPlayer id={OUT_VIDEO.id} title={video.title} channel={video.channel} seconds={video.seconds} amharic={false} note={OUT_VIDEO.note} featured={false} /></ol>
      </section>

      <section id="references" className="max-w-[45rem]">
        <h2 className="title-md mb-6">References</h2>
        <References ids={refs} />
      </section>
    </div>
  );
}
