import { Accordion, Card } from "@heroui/react";
import { faqs, testimonials } from "@/lib/content";
import { TestimonialCarousel } from "@/components/ui/testimonial-carousel";

export function FaqSection() {
  return (
    <>
      <section aria-labelledby="retours-titre">
        <div className="reveal mx-auto max-w-6xl px-5 py-8 lg:px-8 lg:py-14">
          <Card className="mx-auto max-w-3xl rounded-md bg-white p-6 sm:p-8">
            <h3 id="retours-titre" className="text-center text-2xl font-semibold tracking-tight">Quelques retours de mes patients.</h3>
            <div className="mt-8">
              <TestimonialCarousel items={testimonials} />
            </div>
          </Card>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-titre" className="reveal mx-auto max-w-6xl px-5 py-8 lg:px-8 lg:py-14">
        <div className="mx-auto w-full md:w-[70%]">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-titre" className="mt-3 text-[1.75rem] font-semibold leading-tight tracking-tight text-brown sm:text-4xl">
            Vos questions sur la thérapie en ligne
          </h2>

          <div className="mt-10 min-w-0">
            <Accordion className="bg-transparent" defaultExpandedKeys={["q0"]}>
              {faqs.map((f, i) => (
                <Accordion.Item key={f.q} id={`q${i}`} className="bg-transparent">
                  <Accordion.Heading>
                    <Accordion.Trigger className="text-left text-base font-medium">
                      {f.q}
                      <Accordion.Indicator />
                    </Accordion.Trigger>
                  </Accordion.Heading>
                  <Accordion.Panel>
                    <Accordion.Body className="text-ink/80">{f.a}</Accordion.Body>
                  </Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion>
            <Card className="relative isolate mt-4 overflow-hidden rounded-[2rem] bg-teal-deep px-6 py-6 text-center text-white">
              <div aria-hidden="true" className="absolute -right-16 -top-16 -z-10 size-64 animate-drift rounded-full bg-aqua/25 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-20 -left-10 -z-10 size-64 animate-drift rounded-full bg-rose/25 blur-3xl [animation-delay:-8s]" />
              <p className="text-sm text-white/90">
                Si vous avez encore des doutes, vous pouvez me contacter pour poser vos questions, je me ferai un plaisir de vous répondre.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
