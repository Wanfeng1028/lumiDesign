import Image from "next/image";

import { Accordion, AccordionItem } from "@/components/base/accordion/accordion";
import { FAQ_ITEMS } from "./canvas-data";

/**
 * Canvas FAQ — from boardui.com/canvas (captured 2026-12-10). Five
 * questions with the original's own answers, rendered with the installed
 * BoardUI Accordion, with the original's decorative shapes (star, moon,
 * cube, astrix) floating around the section.
 */
export function CanvasFaq() {
  return (
    <section
      id="faq"
      aria-labelledby="canvas-faq-title"
      className="relative mx-auto mt-24 flex w-full max-w-[1276px] scroll-mt-20 flex-col items-center px-3 sm:mt-36 sm:px-6 xl:px-0"
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <Image src="/canvas/faq/star.svg" alt="" width={123} height={109} className="absolute top-0 left-[4%]" />
        <Image src="/canvas/faq/moon.svg" alt="" width={131} height={134} className="absolute top-6 right-[5%]" />
        <Image src="/canvas/faq/cube.svg" alt="" width={173} height={158} className="absolute bottom-0 left-[7%]" />
        <Image src="/canvas/faq/astrix.svg" alt="" width={110} height={106} className="absolute right-[8%] bottom-4" />
      </span>
      <div className="relative flex max-w-[640px] flex-col items-center gap-4 text-center">
        <h2
          id="canvas-faq-title"
          className="text-[32px] leading-[38px] font-medium tracking-[-0.02em] text-balance text-text-primary sm:text-[48px] sm:leading-[53px]"
        >
          Frequently Asked Questions
        </h2>
      </div>
      <div className="relative mt-8 w-full max-w-[860px]">
        <Accordion variant="divided" className="rounded-3xl border border-border-button-default bg-background-primary-default px-5">
          {FAQ_ITEMS.map((item) => (
            <AccordionItem key={item.id} id={item.id} title={item.question} headingLevel={3}>
              {item.answer}
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
