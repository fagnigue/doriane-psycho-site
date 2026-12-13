import { Card } from "@heroui/react";
import { concerns } from "@/lib/content";
import { ConcernIcon } from "@/components/ui/icons";

export function Concerns() {
  return (
    <section id="situations" aria-labelledby="situations-titre" className="reveal mx-auto max-w-6xl px-5 py-8 lg:px-8 lg:py-14">
      <div className="max-w-2xl">
        <h2 id="situations-titre" className="text-[1.75rem] font-semibold leading-tight tracking-tight text-brown sm:text-4xl">
          Ce qui peut vous amener à consulter
        </h2>
        <p className="mt-3 text-lg text-ink/80">Votre situation n’a pas besoin de correspondre exactement à l’un de ces exemples.</p>
      </div>
      <ul className="mt-10 flex flex-wrap justify-center gap-4">
        {concerns.map((c) => (
          <li key={c.title} className="w-full sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]">
            <Card className="surface h-full rounded-md p-4 transition duration-300 hover:border-teal/40">
              <Card.Header>
                <Card.Title className="flex items-start gap-3 text-lg font-semibold">
                  <ConcernIcon name={c.icon} className="size-8 shrink-0 text-brown" />
                  <span className="min-w-0 wrap-break-word">{c.title}</span>
                </Card.Title>
                <Card.Description className="mt-2 text-base text-ink/75">{c.text}</Card.Description>
              </Card.Header>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
