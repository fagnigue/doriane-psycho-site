import { Accordion } from "@heroui/react";
import { faqs, testimonials } from "@/lib/content";
import { TestimonialCarousel } from "@/components/ui/testimonial-carousel";

export function FaqSection() {
  return (
    <>
      <section aria-labelledby="retours-titre" className="reveal mx-auto max-w-6xl px-5 py-8 lg:px-8 lg:py-14">
        <h3 id="retours-titre" className="text-center text-2xl font-semibold tracking-tight">Quelques retours de mes patients.</h3>
        <div className="mt-8">
          <TestimonialCarousel items={testimonials} />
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
            <p className="px-4 pb-3 pt-4 text-sm text-ink/80">
              Si vous avez encore des doutes, vous pouvez me contacter pour poser vos questions, je me ferai un plaisir de vous répondre.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
