import type { ReactNode } from "react";
import { motion } from "framer-motion";

type Props = {
  id: string;
  title: string;
  children: ReactNode;
};

/** A titled page section that fades in when it is first scrolled to. */
export default function Section({ id, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-white/10 px-6 py-16 lg:py-24">
      <motion.div
        className="mx-auto max-w-6xl"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <h2 id={`${id}-title`} className="text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <div className="mt-10">{children}</div>
      </motion.div>
    </section>
  );
}
