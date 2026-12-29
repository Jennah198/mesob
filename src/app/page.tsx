import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ContinueButton } from "@/components/continue-button";
import { CycleGuide } from "@/components/cycle-guide";
import { Disclosure } from "@/components/disclosure";
import { Flower } from "@/components/flower";
import { Photo } from "@/components/photo";
import { Rich } from "@/components/rich";
import { LESSONS, findLesson } from "@/content";
import { DISEASES } from "@/content/diseases";
import { RECIPES } from "@/content/recipes";
import { SOURCES } from "@/content/sources";
import videos from "@/content/videos.json";
import { COUNTRIES, DISHES } from "@/content/countries";
import { DIETS } from "@/content/world";
import { FOODS, WORLD_FOODS } from "@/lib/foods";
import { OUTLINE } from "@/lib/outline";

/** Real questions from the lessons, by lesson and position. */
const ASKED = ([["carbohydrates", 0], ["minerals", 1], ["women-and-men", 3], ["fasting", 1], ["mens-health", 0], ["blood-types", 0]] as const).map(
  ([slug, i]) => ({ lesson: LESSONS[findLesson(slug)].lesson, faq: LESSONS[findLesson(slug)].lesson.faq[i] }),
);

const WEIGHT = [
  ["/weight/lose", "Lose weight", "Stay full on fewer calories and keep your muscle"],
  ["/weight/gain", "Gain weight", "Denser food, more meals and strength training"],
  ["/weight/dorm", "Eat well in a dorm", "Cheap meals with no kitchen, a kettle or a hotplate"],
];
const WORLD = [
  ["/world#countries", `Food from ${COUNTRIES.length} countries`, `${DISHES.length} dishes with calories, protein, salt and a lighter way to have each`],
  ["/world#diets", `${DIETS.length} diets compared`, "Mediterranean, Japanese, keto, vegan and more, with a full day of each"],
  ["/recipes#world", "Recipes from other kitchens", "Salmon, bolognese, stir-fry, curry, steak and a better burger"],
  ["/world/worth-it", "What is worth the money", "Organic, supplements, protein powder and imported superfoods"],
  ["/world/eating-out", "Eating out", "What to order in eight kinds of restaurant"],
];
const QUESTIONS = LESSONS.reduce((n, { lesson }) => n + lesson.faq.length, 0);

const FACTS = [
  [Object.keys(SOURCES).length, "sources: WHO, Ethiopian research, Cochrane reviews and health institutes"],
  [QUESTIONS, "common questions, each answered in a few lines"],
  [Object.keys(videos).length, "videos, sorted into the order to watch them"],
] as const;

const TOOLS = [
  ["/diseases", "Diseases", `Cause and prevention of ${DISEASES.length} illnesses, from malaria to kidney failure`],
  ["/facts", "Condition facts", "Diabetes, blood pressure and anaemia: numbers, studies and open questions"],
  ["/recipes", "Recipes", `${RECIPES.length} dishes, each with a lighter and a richer version`],
  ["/foods", "Food table", `Energy, protein and minerals in ${FOODS.length + WORLD_FOODS.length} foods`],
  ["/plate", "Plate checker", "See which food groups your meal is missing"],
  ["/calculators", "Calculators", "Estimate energy, protein, BMI and salt"],
  ["/plan", "Study plan", "Spread the lessons over weeks you can keep"],
];

export default function Home() {
  return (
    <>
      <section className="wrap grid items-center gap-10 pt-8 pb-4 lg:min-h-[min(calc(100dvh-4rem),54rem)] lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-8">
        <div className="enter">
          <h1 className="title-xl">Learn nutrition from the Ethiopian table</h1>
          <p className="text-soft mt-6 max-w-[34rem] text-lg leading-[1.65]">
            {LESSONS.length} short lessons, from first principles to expert level. Every one gives you the answer first, then the evidence.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ContinueButton outline={OUTLINE} />
            <Link href="/course" className="btn btn-quiet min-h-12 px-5">See the course</Link>
          </div>
          <p className="text-muted mt-6 text-[0.9375rem]">
            Free, with no sign-in. Made by <a className="link" href="https://nezira.work" target="_blank" rel="noreferrer">nezira.work</a>
          </p>
        </div>
        <div className="enter relative [animation-delay:60ms]">
          <Photo id="table" eager sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[4/3] w-full lg:aspect-auto lg:h-[calc(100dvh-8rem)] lg:max-h-[46rem] lg:min-h-[32rem]" />
          <Link href="/plate" className="bg-card absolute inset-x-3 bottom-3 flex items-center gap-4 rounded-xl p-3 pr-5 shadow-[var(--shadow)] sm:right-auto sm:bottom-4 sm:left-4 sm:max-w-sm">
            <Flower filled={[true, true, false, false, true, true]} className="size-16 shrink-0" />
            <span className="leading-snug">
              <span className="block font-medium">Injera, shiro, vegetables and oil make 4 of 6 food groups</span>
              <span className="text-leaf mt-1 inline-flex items-center gap-1.5 text-[0.9375rem]">Check your own plate <ArrowRight className="size-4" aria-hidden /></span>
            </span>
          </Link>
        </div>
      </section>

      <section className="wrap grid items-start gap-x-16 gap-y-8 pt-20 lg:grid-cols-[5fr_7fr] lg:pt-28">
        <div className="lg:sticky lg:top-24">
          <h2 className="title-lg">Ask what you really want to know</h2>
          <p className="text-soft mt-4 max-w-[42ch] text-lg">Every lesson answers the common questions on its topic, in a few lines.</p>
        </div>
        <div className="border-b">
          {ASKED.map(({ lesson, faq }, i) => (
            <Disclosure key={faq.q} title={faq.q} open={i === 0}>
              <p><Rich text={faq.a} /></p>
              <Link href={`/learn/${lesson.slug}#faq`} className="link text-leaf mt-2 inline-block">{lesson.title}</Link>
            </Disclosure>
          ))}
        </div>
      </section>

      <section className="wrap grid items-center gap-x-16 gap-y-8 pt-24 lg:grid-cols-[5fr_7fr] lg:pt-32">
        <div>
          <h2 className="title-lg">Food and training through the monthly cycle</h2>
          <p className="text-soft mt-4 max-w-[42ch] text-lg">What each phase changes, what to eat, how to move, and which trends have no evidence.</p>
          <Link href="/learn/menstrual-cycle" className="btn mt-6">Open the lesson</Link>
        </div>
        <CycleGuide />
      </section>

      <section className="wrap grid items-center gap-x-16 gap-y-10 pt-24 lg:grid-cols-[7fr_5fr] lg:pt-32">
        <Photo id="combo" sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[3/2] w-full" />
        <div>
          <h2 className="title-lg">Lose or gain weight with food you know</h2>
          <p className="text-soft mt-4 text-lg">A daily target, the plate, full menus for ordinary and fasting days, and the exercise that fits.</p>
          <ul className="mt-6 border-b">
            {WEIGHT.map(([href, name, text]) => (
              <li key={href} className="border-t">
                <Link href={href} className="row -mx-3 flex items-center gap-4 px-3 py-4">
                  <span className="flex-1"><span className="block text-lg font-medium">{name}</span><span className="text-soft">{text}</span></span>
                  <ArrowRight className="text-muted size-[1.125rem] shrink-0" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/weight" className="btn mt-6">Get your daily target</Link>
        </div>
      </section>

      <section className="wrap grid items-center gap-x-16 gap-y-10 pt-24 lg:grid-cols-[5fr_7fr] lg:pt-32">
        <div>
          <h2 className="title-lg">Eat from the rest of the world too</h2>
          <p className="text-soft mt-4 text-lg">For a bigger budget, or a taste for foreign food. Same evidence, same plain answers.</p>
          <ul className="mt-6 border-b">
            {WORLD.map(([href, name, text]) => (
              <li key={href} className="border-t">
                <Link href={href} className="row -mx-3 flex items-center gap-4 px-3 py-4">
                  <span className="flex-1"><span className="block text-lg font-medium">{name}</span><span className="text-soft">{text}</span></span>
                  <ArrowRight className="text-muted size-[1.125rem] shrink-0" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Photo id="world" sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[4/3] w-full max-lg:order-first" />
      </section>

      <section className="wrap pt-24 lg:pt-32">
        <h2 className="title-lg max-w-[20ch]">Eight stages, from the basics to expert practice</h2>
        <ol className="mt-10 grid gap-x-16 md:grid-cols-2">
          {OUTLINE.map((s, i) => (
            <li key={s.id} className="border-t">
              <Link href={`/course#${s.id}`} className="row -mx-3 grid h-full grid-cols-[1.75rem_1fr] gap-x-3 px-3 py-5">
                <span className="text-leaf text-lg font-medium tabular-nums">{i + 1}</span>
                <span>
                  <span className="block text-lg leading-snug font-medium">{s.title}</span>
                  <span className="text-soft mt-1 block">{s.goal}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap grid items-center gap-x-16 gap-y-10 pt-24 lg:grid-cols-[7fr_5fr] lg:pt-32">
        <Photo id="harvest" sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[3/2] w-full" />
        <div>
          <h2 className="title-lg">See where the facts come from</h2>
          <dl className="mt-8 border-b">
            {FACTS.map(([n, text]) => (
              <div key={text} className="grid grid-cols-[5rem_1fr] items-baseline border-t py-4">
                <dt className="text-leaf text-2xl font-medium tabular-nums">{n}</dt>
                <dd className="text-soft">{text}</dd>
              </div>
            ))}
          </dl>
          <Link href="/about" className="link mt-5 inline-block">How facts were checked, and the limits</Link>
        </div>
      </section>

      <section className="wrap pt-24 lg:pt-32">
        <h2 className="title-lg">Tools for your real meals</h2>
        <ul className="mt-8 grid gap-x-10 md:grid-cols-2">
          {TOOLS.map(([href, name, text]) => (
            <li key={href} className="border-t">
              <Link href={href} className="row -mx-3 flex items-center gap-4 px-3 py-5">
                <span className="flex-1">
                  <span className="block text-lg font-medium">{name}</span>
                  <span className="text-soft">{text}</span>
                </span>
                <ArrowRight className="text-muted size-[1.125rem] shrink-0" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
