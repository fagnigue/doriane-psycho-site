import Link from "next/link";
import { Decor } from "@/components/ui/decor";
import { ArrowIcon } from "@/components/ui/icons";

export function About() {
  return (
    <section id="qui-suis-je" aria-labelledby="approche-titre" className="reveal relative isolate mx-auto max-w-6xl px-5 py-8 lg:px-8 lg:py-14">
      <Decor tone="aqua" className="right-0 top-10 size-72" />
      <div className="max-w-3xl">
        <p className="eyebrow">Qui suis-je ?</p>
        <h2 id="approche-titre" className="mt-3 text-[1.75rem] font-semibold leading-tight tracking-tight text-brown sm:text-4xl">
          Une thérapie qui s&apos;adapte à vous, pas l&apos;inverse.
        </h2>
        <p className="mt-5 text-ink/85">
          Je suis Doriane Zoko, <strong><em>psychologue clinicienne</em></strong>, et je vous reçois en <strong><em>visioconférence</em></strong>, où que vous soyez. Je ne viens pas avec des réponses toutes faites. Je vous accompagne pour que <em>vous</em> trouviez les vôtres.
        </p>
        <Link href="/qui-suis-je" className="group/cta mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brown">
          Chaque personne est unique, et mon accompagnement l&apos;est aussi. <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}
