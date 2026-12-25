import type { ReactNode } from "react";
import { motion } from "framer-motion";

type Props = {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
};

export default function Section({ id, title, intro, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="px-6 py-16 sm:py-24">
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <h2 id={`${id}-title`} className="text-3xl sm:text-4xl font-bold">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-2xl text-lg text-gray-400">{intro}</p>}
        <div className="mt-10">{children}</div>
      </motion.div>
    </section>
  );
}
