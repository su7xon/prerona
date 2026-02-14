"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="container-custom section-padding space-y-16">
      <section className="space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-4xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl"
        >
          About <span className="text-[var(--brand-orange)]">Pranavananda International School</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="max-w-4xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl"
        >
          Pranavananda International School is an educational institution of
          Bharat Sevashram Sangha, the century‑old great philanthropic and
          leading monastic organisation in India and abroad. It imparts
          present‑day modern education blended with high moral values and strict
          discipline.
        </motion.p>
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm"
        >
          <h2 className="text-2xl font-bold text-[var(--fg)] mb-4">
            Holistic Development
          </h2>
          <p className="text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            Education here is a holistic approach towards all‑round development
            and progress of the present generation – physical, mental,
            intellectual, moral, spiritual, social and emotional. The aim is to
            prepare responsible, accountable, patriotic, dutiful, respectful,
            successful and worthy citizens of our holy motherland.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm"
        >
          <h2 className="text-2xl font-bold text-[var(--fg)] mb-4">
            Guiding Principles
          </h2>
          <p className="text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            The guiding principles of Acharya Srimat Swami Pranavanandaji
            Maharaj, the illustrious patriot saint and nation‑builder of
            unparalleled spiritual power and the founder of Bharat Sevashram
            Sangha, form the core values of the school. These values transform
            human qualities into godly ones and inspire students to live a
            dignified and meaningful life across the globe.
          </p>
        </motion.div>
      </section>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="w-full"
      >
        <Image
          src="/slogan.jpg"
          alt="School slogan"
          width={1400}
          height={400}
          className="w-full h-auto rounded-3xl object-cover shadow-lg"
        />
      </motion.div>
    </div>
  );
}


