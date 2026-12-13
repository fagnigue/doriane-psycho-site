import Image from "next/image";
import { Card } from "@heroui/react";
import { consultationFacts, steps } from "@/lib/content";
import { CtaLink } from "@/components/ui/cta-link";
import { FactIcon } from "@/components/ui/icons";

export function HowItWorks() {
  return (
    <section id="cadre-tarif" aria-labelledby="seance-titre">
      <div className="reveal mx-auto max-w-6xl px-5 py-8 lg:px-8 lg:py-14">
        <div className="max-w-2xl">
          <p className="eyebrow">Cadre et tarif</p>
          <h2 id="seance-titre" className="mt-3 text-[1.75rem] font-semibold leading-tight tracking-tight text-brown sm:text-4xl">
            Votre première séance, simplement.
          </h2>
          <p className="mt-3 text-lg text-brown">Vous n’avez rien à préparer.</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <Card className="flex min-w-0 flex-col items-start gap-5 rounded-md bg-white p-6 lg:col-span-5">
            <div>
              <p className="text-5xl font-semibold tracking-tight text-brown">60 €</p>
              <p className="mt-4 text-sm text-ink/85">Certaines mutuelles proposent un remboursement des séances de psychologie.</p>
            </div>

            <ul className="grid gap-4">
              {consultationFacts.map((f) => (
                <li key={f.title} className="flex items-center gap-3">
                  <span className="inline-flex shrink-0 text-brown">
                    <FactIcon name={f.icon} />
                  </span>
                  <p className="text-base text-ink">{f.title}</p>
                </li>
              ))}
            </ul>

            <CtaLink>Prendre rendez-vous</CtaLink>
          </Card>

          <div className="rounded-md p-6 lg:col-span-7">
            <div>
              <h3 className="text-xl font-semibold">Comment se passe la première séance ?</h3>
            </div>
            <div>
              <ol className="mt-2 grid gap-4 sm:grid-cols-2">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-3">
                    <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-rose/40 text-xs font-semibold text-brown">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold">{s.title}</h3>
                      <p className="mt-1 text-sm text-ink/75">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Image src="/Psychologist-cuate.svg" alt="Illustration psychologue" width={400} height={400} className="mt-6 w-full max-w-xs mx-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
