import { heroesQuery } from "@/lib/sanity.query";
import { HeroeType } from "@/types";
import EasterEgg from "../shared/EasterEgg";
import { Slide } from "../../animation/Slide";
import { sanityFetch } from "@/lib/sanity.client";
import RefLink from "../shared/RefLink";

export default async function Heroes() {
  const heroes: HeroeType[] = await sanityFetch({
    query: heroesQuery,
    tags: ["heroe"],
  });

  return (
    <section className="mt-20 max-w-5xl">
      <Slide delay={0.1}>
        <h2 className="font-display font-black uppercase tracking-tight text-4xl mb-4 text-ink">
          Heroes
        </h2>
        <p className="text-muted font-medium max-w-2xl">
          Inspired by{" "}
          <RefLink
            href="https://rafa.design"
            className="text-brand font-bold underline underline-offset-4"
          >
            Rafael Condo&apos;s
          </RefLink>{" "}
          heroes list, here&apos;s my curated lineup of builders and engineers
          I&apos;d love to meet someday.{" "}
          <strong className="font-black text-ink">
            &ldquo;In no particular order&rdquo;
          </strong>
        </p>
      </Slide>

      <ul className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-4 mt-10">
        {heroes.map((heroe) => (
          <li
            key={heroe._id}
            className="flex items-center gap-x-2 bg-surface-elevated border-4 border-ink shadow-brutal-xs px-3 py-2"
          >
            <EasterEgg isMet={heroe.met} />
            <RefLink
              href={heroe.url}
              className={`font-display font-bold tracking-wide hover:underline ${
                heroe.met ? "text-brand" : "text-ink"
              }`}
            >
              {heroe.name}
            </RefLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
