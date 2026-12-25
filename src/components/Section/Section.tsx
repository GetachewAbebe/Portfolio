import type { ReactNode } from "react";
import { motion } from "framer-motion";

type Props = {
  id: string;
  title: string;
  children: ReactNode;
};

/** A page section. On wide screens the title stays in view beside its content. */
export default function Section({ id, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-white/10 px-6 py-16 lg:py-24">
      <motion.div
        className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[13rem_1fr] lg:gap-12"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <h2
          id={`${id}-title`}
          className="self-start text-2xl font-semibold tracking-tight lg:sticky lg:top-28"
        >
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </motion.div>
    </section>
  );
}
