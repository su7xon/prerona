"use client";

import { motion } from "framer-motion";
import { FaWhatsapp, FaYoutube, FaInstagram, FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";

export default function ContactPage() {
  return (
    <div className="container-custom section-padding space-y-16">
      <section className="space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-4xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl"
        >
          Get in <span className="text-[var(--brand-orange)]">touch</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="max-w-2xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl"
        >
          We&apos;re here to help. Reach out to us through any of our channels or fill out the form below.
        </motion.p>
      </section>

      <div className="flex flex-wrap gap-4 mb-8">
        <motion.a
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          href="https://www.pisgurugram.com/Content.aspx?Id=MandatoryPubDis"
          target="_blank"
          className="bg-[var(--brand-orange)] text-white px-6 py-2 rounded-full hover:bg-orange-600 transition shadow-sm"
        >
          Mandatory Public Disclosure
        </motion.a>

        <motion.a
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          href="https://app.campuspro.in/"
          target="_blank"
          className="bg-[var(--brand-orange)] text-white px-6 py-2 rounded-full hover:bg-orange-600 transition shadow-sm"
        >
          Fee Payment
        </motion.a>
      </div>

      <section className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <motion.form
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-6 rounded-3xl border border-gray-100 bg-white p-8 shadow-sm"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-semibold text-[var(--fg)]">
                Name
              </label>
              <input
                id="name"
                name="name"
                placeholder="Your name"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[var(--fg)] outline-none ring-0 transition focus:border-[var(--brand-orange)] focus:ring-4 focus:ring-[var(--brand-orange)]/10"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-semibold text-[var(--fg)]">
                Email
              </label>
              <input
                id="email"
                name="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[var(--fg)] outline-none transition focus:border-[var(--brand-orange)] focus:ring-4 focus:ring-[var(--brand-orange)]/10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-semibold text-[var(--fg)]">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="How can we help you?"
              className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[var(--fg)] outline-none transition focus:border-[var(--brand-orange)] focus:ring-4 focus:ring-[var(--brand-orange)]/10"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-[var(--brand-orange)] px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-200 sm:w-auto"
          >
            Send Message
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="space-y-8"
        >
          <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--brand-orange)] mb-2">
                Visit Us
              </p>
              <p className="text-lg text-[var(--muted)] leading-relaxed">
                Wazirpur, Sector – 92,
                <br />
                Gurugram, Haryana - 122505
              </p>
            </div>
            <div className="h-px bg-gray-100" />
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--brand-orange)] mb-1">
                  Phone
                </p>
                <div className="text-lg text-[var(--muted)] space-y-1">
                  <p>8448293021, 8448293023, 8448293024</p>
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--brand-orange)] mb-1">
                  Email
                </p>
                <a href="mailto:bsspisggn@gmail.com" className="text-lg text-[var(--muted)] hover:text-[var(--brand-orange)] transition-colors">
                  bsspisggn@gmail.com
                </a>
              </div>
            </div>
            <div className="h-px bg-gray-100" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--brand-orange)] mb-4">
                Follow Us
              </p>
              <div className="flex gap-4 text-2xl text-[var(--brand-orange)]">
                <a href="https://www.youtube.com/results?search_query=pranavananda+international+school" target="_blank" className="hover:scale-110 transition-transform">
                  <FaWhatsapp />
                </a>
                <a href="https://www.youtube.com/results?search_query=pranavananda+international+school" target="_blank" className="hover:scale-110 transition-transform">
                  <FaYoutube />
                </a>
                <a href="https://www.instagram.com/pisgurugram/" target="_blank" className="hover:scale-110 transition-transform">
                  <FaInstagram />
                </a>
                <a href="https://pisgurugram.com/Content.aspx?Id=Media#" target="_blank" className="hover:scale-110 transition-transform">
                  <FaLinkedin />
                </a>
                <a href="https://pisgurugram.com/Content.aspx?Id=Media#" target="_blank" className="hover:scale-110 transition-transform">
                  <FaTwitter />
                </a>
                <a href="https://www.facebook.com/PISGURUGRAM" target="_blank" className="hover:scale-110 transition-transform">
                  <FaFacebook />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div >
  );
}

