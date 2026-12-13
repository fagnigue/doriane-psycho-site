import { Decor } from "@/components/ui/decor";
import { PortraitFrame } from "@/components/ui/portrait-frame";

export default function QuiSuisJe() {
  return (
    <main className="overflow-x-clip">
      <section aria-labelledby="approche-titre" className="relative isolate mx-auto max-w-6xl px-5 py-8 lg:px-8 lg:py-14">
        <Decor tone="aqua" className="right-0 top-10 size-72" />
        <div className="surface grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-12">
          <PortraitFrame className="aspect-4/5 w-full max-w-sm justify-self-center lg:col-span-4 lg:max-w-none" />

          <div className="min-w-0 lg:col-span-8">
            <p className="eyebrow">Qui suis-je ?</p>
            <h1 id="approche-titre" className="mt-3 text-[1.75rem] font-semibold leading-tight tracking-tight text-brown sm:text-4xl">
              Une thérapie qui s'adapte à vous, pas l'inverse.
            </h1>
            <p className="mt-5 text-sm font-semibold text-brown">Chaque personne est unique, et mon accompagnement l'est aussi.</p>
            <div className="mt-5 space-y-4 text-ink/85">
              <p>Je suis Doriane Zoko, <strong><em>psychologue clinicienne</em></strong>, et je vous reçois en <strong><em>visioconférence</em></strong>, où que vous soyez.</p>
              <p>Mon approche est <strong><em>intégrative à dominante TCC</em></strong>, avec une attention particulière aux <strong><em>éléments culturels</em></strong> : j'adapte mes outils à votre réalité plutôt que d'appliquer un protocole standard.</p>
              <p>Je ne viens pas avec des réponses toutes faites. Je vous accompagne pour que <em>vous</em> trouviez les vôtres. Mon rôle ? Créer <strong>un espace sûr, sans jugement,</strong>un espace sûr, sans jugement, où vous pouvez vous exprimer tel que vous le ressentez.</p>
              <p>Pour moi, la démarche thérapeutique est avant tout <strong>une collaboration</strong>: c'est dans cette alliance que le changement devient possible.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
