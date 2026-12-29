import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { HALAL_SOURCES, HalalNote } from "@/components/halal";
import { PageHead } from "@/components/page-head";
import { DishPhoto } from "@/components/dish-photo";
import { Cites, References, Rich } from "@/components/rich";
import { RECIPES } from "@/content/recipes";
import { COUNTRIES, DISHES } from "@/content/countries";
import { CITY, DIETS, FIRST } from "@/content/world";
import { DAILY, type Nutrient, WORLD_FOODS, sumOf, totals } from "@/lib/foods";

export const metadata: Metadata = { title: "World table", description: "Dishes from twelve countries with their calories, protein and salt, and twelve diets with what trials found." };

const COMPARE: [Nutrient, string][] = [["protein", "Protein"], ["fibre", "Fibre"], ["calcium", "Calcium"], ["iron", "Iron"], ["vitC", "Vitamin C"]];
const LOW = 0.5;

const MORE = [
  ["/recipes#world", "Recipes from other kitchens", `${RECIPES.filter((r) => r.from).length} dishes, each with a lighter and a richer version`],
  ["/foods#quinoa", "Supermarket foods", `Minerals and vitamins in ${WORLD_FOODS.length} foods, from salmon to pizza`],
  ["/world/worth-it", "Is it worth the money?", "Organic, supplements, protein powder and imported superfoods"],
  ["/world/eating-out", "Eating out", "What to order in eight kinds of restaurant"],
];

export default function Page() {
  const refs = [...new Set([...[...FIRST, CITY].flatMap((c) => c.s ?? []), ...HALAL_SOURCES])];
  const days = DIETS.map((d) => {
    const items = d.day.meals.flatMap((m) => m.items);
    return { ...d, kcal: totals(items).kcal, salt: sumOf(items, "sodium") / 400, sums: COMPARE.map(([n]) => sumOf(items, n)) };
  });
  return (
    <div className="wrap [&>section]:mt-20">
      <PageHead title="World table">
        <p>For when you can buy more, or simply like food from elsewhere. Pick a country for its dishes, or a diet for its evidence.</p>
      </PageHead>

      <section id="countries" className="mt-0!">
        <h2 className="title-md">Food by country</h2>
        <p className="text-soft mt-3 mb-6 max-w-[65ch]">{DISHES.length} well-known dishes, each with its calories, protein and salt, and a lighter way to have it. None uses pork or alcohol, and what still needs a halal check is labelled.</p>
        <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {COUNTRIES.map((c, i) => (
            <li key={c.slug}>
              <Link href={`/world/country/${c.slug}`} className="group block">
                <DishPhoto id={c.cover} alt="" eager={i < 2} priority={i === 0} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 48vw, 100vw" className="aspect-[4/3] w-full" />
                <span className="link mt-3 block text-lg font-medium decoration-transparent! group-hover:decoration-current!">{c.name}</span>
                <span className="text-soft block">{c.dishes.filter((d) => d.id !== c.cover).slice(0, 3).map((d) => d.name).join(", ")} and more</span>
              </Link>
            </li>
          ))}
        </ul>
        <div id="halal" className="mt-12 scroll-mt-24"><HalalNote order={refs} /></div>
      </section>

      <section className="grid items-start gap-x-16 gap-y-8 lg:grid-cols-[7fr_5fr]">
        <div>
          <h2 className="title-md mb-6">What to change first when you can spend more</h2>
          <ol className="border-b">
            {FIRST.map((r, i) => (
              <li key={r.text} className="grid grid-cols-[2rem_1fr] border-t py-4">
                <span className="text-leaf font-medium tabular-nums">{i + 1}</span>
                <span><Rich text={r.text} /><Cites ids={r.s} order={refs} /></span>
              </li>
            ))}
          </ol>
        </div>
        <div className="bg-leaf-wash rounded-2xl p-6 sm:p-8">
          <h2 className="text-lg">More money isn&apos;t always better food</h2>
          <p className="mt-2"><Rich text={CITY.text} /><Cites ids={CITY.s} order={refs} /></p>
        </div>
      </section>

      <section id="diets">
        <h2 className="title-md">Twelve diets, side by side</h2>
        <p className="text-soft mt-3 mb-6 max-w-[65ch]">The best thing studies found about each, and its weakest point. Open one for the evidence and a full day of food.</p>
        <ul className="border-b">
          {DIETS.map((d) => (
            <li key={d.slug} className="border-t">
              <Link href={`/world/${d.slug}`} className="row -mx-3 grid gap-x-8 gap-y-2 px-3 py-4 md:grid-cols-[5fr_4fr_4fr_1.125rem] md:items-center">
                <span><span className="block text-lg font-medium">{d.name}</span><span className="text-soft">{d.line}</span></span>
                <span><span className="text-leaf block text-[0.9375rem]">Best result</span>{d.best}</span>
                <span><span className="text-muted block text-[0.9375rem]">Weak point</span>{d.weak}</span>
                <ArrowRight className="text-muted size-[1.125rem] max-md:hidden" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="compare">
        <h2 className="title-md">One day of each, in numbers</h2>
        <p className="text-soft mt-3 mb-6 max-w-[65ch]">Every diet has a sample day of about 2,000 kcal, added up from the food table. The marked figures fall below half of the daily value used on food labels.</p>
        <div className="panel relative overflow-x-auto" tabIndex={0} role="region" aria-label="Nutrients in one day of each diet">
          <table className="w-full min-w-[46rem] text-right tabular-nums">
            <thead>
              <tr className="text-muted">
                <th scope="col" className="border-b py-2.5 pr-4 pl-5 text-left font-normal">Diet</th>
                <th scope="col" className="border-b py-2.5 pr-4 font-normal">Energy, kcal</th>
                {COMPARE.map(([n, name]) => <th key={n} scope="col" className="border-b py-2.5 pr-4 font-normal">{name}, {DAILY[n]!.unit}</th>)}
                <th scope="col" className="border-b py-2.5 pr-5 font-normal">Salt, g</th>
              </tr>
            </thead>
            <tbody>
              {days.map((d) => (
                <tr key={d.slug} className="border-b last:border-b-0">
                  <th scope="row" className="py-2.5 pr-4 pl-5 text-left font-medium"><Link href={`/world/${d.slug}#day`} className="link">{d.name}</Link></th>
                  <td className="text-soft pr-4">{(Math.round(d.kcal / 10) * 10).toLocaleString("en")}</td>
                  {d.sums.map((v, i) => {
                    const low = v < LOW * DAILY[COMPARE[i][0]]!.dv;
                    return <td key={i} className={`pr-4 ${low ? "text-bad font-medium" : "text-soft"}`}>{low && <span aria-hidden>↓ </span>}{Math.round(v).toLocaleString("en")}{low && <span className="sr-only"> (low)</span>}</td>;
                  })}
                  <td className="text-soft pr-5">{d.salt.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-soft mt-4 max-w-[65ch]">Other days would give other numbers. Salt counts only what is already in the food, not what you add while cooking.</p>
      </section>

      <section>
        <h2 className="title-md mb-6">Cook it, buy it, order it</h2>
        <ul className="grid gap-x-10 border-b md:grid-cols-2">
          {MORE.map(([href, name, text]) => (
            <li key={href} className="border-t">
              <Link href={href} className="row -mx-3 flex items-center gap-4 px-3 py-5">
                <span className="flex-1"><span className="block text-lg font-medium">{name}</span><span className="text-soft">{text}</span></span>
                <ArrowRight className="text-muted size-[1.125rem] shrink-0" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="references" className="max-w-[45rem]">
        <h2 className="title-md mb-6">References</h2>
        <References ids={refs} />
      </section>
    </div>
  );
}
