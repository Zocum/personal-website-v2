import { motion } from "framer-motion";

const points = [
  "Production websites for global manufacturers, built in TypeScript, React and Next.js.",
  "WCAG accessibility work for Bosch Power Tools.",
  "Accessible interfaces built on design systems.",
  "Agile teams with code reviews and sprint planning.",
];

const stack = ["TypeScript", "React", "Next.js", "WCAG", "Design systems", "Agile"];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center text-3xl font-bold sm:text-4xl"
        >
          Experience
        </motion.h2>

        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-gray-800 bg-gray-900/60 p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-xl font-bold text-white">
              Frontend Developer · Kittelberger
            </h3>
            <p className="text-sm font-medium text-[var(--color-primary)]">
              4+ years · Germany
            </p>
          </div>
          <p className="mt-2 text-gray-300">
            Digital agency building websites for global brands like Wirtgen,
            Bosch Power Tools and Buderus.
          </p>

          <ul className="mt-6 space-y-3 text-sm leading-relaxed text-gray-300">
            {points.map((p) => (
              <li key={p} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]"
                />
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Main tools">
            {stack.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-gray-800/80 px-3 py-1 text-[11px] font-medium text-gray-400"
              >
                {tag}
              </li>
            ))}
          </ul>
        </motion.article>
      </div>
    </section>
  );
}
