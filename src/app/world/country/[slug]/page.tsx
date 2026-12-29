import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BackButton } from "@/components/back-button";
import { DishPhoto } from "@/components/dish-photo";
import { HALAL_SOURCES, HalalCheck, HalalNote } from "@/components/halal";
import { ShowGrams } from "@/components/meals";
import { Cites, References } from "@/components/rich";
import { COUNTRIES, type Dish, KINDS } from "@/content/countries";
import { RECIPES } from "@/content/recipes";
import type { SourceId } from "@/content/sources";
import { getFood, isPlant, shortName, totals } from "@/lib/foods";

export const dynamicParams = false;

export function generateStaticParams() {
  return COUNTRIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/world/country/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = COUNTRIES.find((x) => x.slug === slug);
  return c ? { title: `Food from ${c.name}`, description: `${c.dishes.map((d) => d.name).join(", ")}: calories, protein, salt and a lighter way to have each.` } : {};
}

/** Half of the 5 g of salt that WHO sets as the limit for a day. */
const SALTY = 2.5;

function tags(d: Dish) {
  return [
    d.items.every(([id]) => isPlant(getFood(id))) && (d.stock ? "Often made with fish stock" : "No animal food"),
  ].filter((x) => x !== false);
}

export default async function Page({ params }: PageProps<"/world/country/[slug]">) {
  const { slug } = await params;
  const at = COUNTRIES.findIndex((x) => x.slug === slug);
  const c = COUNTRIES[at];
  if (!c) notFound();
  const refs = [...new Set<SourceId>([...(c.well.s ?? []), ...(c.watch.s ?? []), "usda-sr", "who-sodium", ...HALAL_SOURCES])];
  const dishes = c.dishes.toSorted((a, b) => KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind));
  const recipes = RECIPES.filter((r) => c.recipes.includes(r.slug));
  const near = [COUNTRIES[(at + COUNTRIES.length - 1) % COUNTRIES.length], COUNTRIES[(at + 1) % COUNTRIES.length]];
  const facts = [["What it does well", c.well], ["What to watch", c.watch], ["Closest to home", { text: c.home, s: undefined }]] as const;

  return (
    <div className="wrap [&>section]:mt-20">
      <header className="pt-8">
        <BackButton href="/world#countries">Back to all countries</BackButton>
        <h1 className="title-lg mt-8">{c.name}</h1>
        <p className="text-soft mt-4 text-lg">{c.line}</p>
      </header>

      <dl className="mt-10 grid gap-x-10 gap-y-6 md:grid-cols-3">
        {facts.map(([name, x]) => (
          <div key={name} className="border-t pt-4">
            <dt className="text-leaf font-medium">{name}</dt>
            <dd className="mt-1">{x.text}<Cites ids={x.s} order={refs} /></dd>
          </div>
        ))}
      </dl>

      <section id="dishes" className="mt-14!">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
          <h2 className="title-md">{dishes.length} dishes to know</h2>
          <ShowGrams />
        </div>
        <ul className="mt-6 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.map((d, i) => {
            const t = totals(d.items);
            const salt = t.sodium / 400;
            return (
              <li key={d.id} id={d.id} className="scroll-mt-24">
                <DishPhoto id={d.id} alt={`${d.name}: ${d.line.charAt(0).toLowerCase()}${d.line.slice(1)}`} eager={i < 2} priority={i === 0} sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw" className="aspect-[4/3] w-full" />
                <p className="text-muted mt-4 text-[0.9375rem]">{[d.kind, ...tags(d)].join(" · ")}</p>
                <h3 className="text-xl">{d.name}</h3>
                <p className="text-soft">{d.line}</p>
                <p className="mt-2 tabular-nums">
                  <span className="text-leaf font-medium">{(Math.round(t.kcal / 10) * 10).toLocaleString("en")} kcal, {Math.round(t.protein)} g protein</span>
                  <span className={salt >= SALTY ? "text-bad font-medium" : "text-soft"}>, {salt.toFixed(1)} g salt</span>
                </p>
                <p className="text-soft mt-2 text-[0.9375rem]">
                  {d.items.filter(([id]) => id !== "salt").map(([id, g], n) => (
                    <span key={id}>{n > 0 && ", "}{shortName(getFood(id))}<span className="grams"> ({Math.round(g)} g)</span></span>
                  ))}
                </p>
                <p className="mt-2"><span className="font-medium">Lighter:</span> {d.lighter}</p>
                <HalalCheck ids={d.items.map(([id]) => id)} often={d.often} className="mt-3 block" />
              </li>
            );
          })}
        </ul>
        <p className="text-soft mt-10 max-w-[65ch]">Estimates for one normal portion, added up from a typical home recipe.<Cites ids={["usda-sr"]} order={refs} /> Restaurants often serve more, with more oil and salt. Salt in red is half or more of WHO&apos;s limit of 5 g a day.<Cites ids={["who-sodium"]} order={refs} /></p>
        <div className="mt-8"><HalalNote order={refs} /></div>
      </section>

      {recipes.length > 0 && (
        <section>
          <h2 className="title-md mb-4">Cook it at home</h2>
          <ul className="border-b">
            {recipes.map((r) => (
              <li key={r.slug} className="border-t">
                <Link href={`/recipes/${r.slug}`} className="row -mx-3 block px-3 py-4"><span className="block text-lg font-medium">{r.name}</span><span className="text-soft">{r.line}</span></Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="references" className="max-w-[45rem]">
        <h2 className="title-md mb-6">References</h2>
        <References ids={refs} />
      </section>

      <nav aria-label="Other countries" className="mt-16 flex flex-wrap justify-between gap-3 border-t pt-6">
        {near.map((x, i) => <Link key={x.slug} href={`/world/country/${x.slug}`} className="link inline-flex min-h-11 items-center"><span className="sr-only">{i ? "Next: " : "Previous: "}</span>{x.name}</Link>)}
      </nav>
    </div>
  );
}
