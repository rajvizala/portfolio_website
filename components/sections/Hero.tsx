"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { hero, personal } from "@/lib/data";
import TextScramble from "@/components/ui/TextScramble";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] flex-col justify-between px-4 pb-8 pt-24 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
      <div className="mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8 flex items-center gap-3"
        >
          <span className="h-2 w-2 rounded-full bg-[var(--green)] shadow-[0_0_8px_var(--green)]" />
          <span className="font-mono text-xs tracking-wider text-[var(--green)]">
            AVAILABLE FOR WORK
          </span>
        </motion.div>

        <div className="mb-8 lg:mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-[clamp(3.5rem,11vw,13rem)] font-bold leading-[0.85] tracking-tighter text-[var(--white)]"
          >
            RAJVI
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-[clamp(3.5rem,11vw,13rem)] font-bold leading-[0.85] tracking-tighter text-[var(--white)]"
          >
            ZALA<span className="text-[var(--green)]">.</span>
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-10 lg:mb-14"
        >
          <TextScramble
            text={hero.role}
            className="font-mono text-sm tracking-wider text-[var(--green)] sm:text-base"
            speed={30}
            delay={800}
          />
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="max-w-xl text-base leading-relaxed text-[var(--gray-400)] sm:text-lg lg:text-xl"
          >
            {hero.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex items-end gap-12 lg:justify-end"
          >
            <div>
              <p className="font-display text-3xl font-bold text-[var(--white)] sm:text-4xl">
                3+
              </p>
              <p className="mt-1 font-mono text-xs text-[var(--gray-500)]">
                YEARS EXP
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-[var(--white)] sm:text-4xl">
                10+
              </p>
              <p className="mt-1 font-mono text-xs text-[var(--gray-500)]">
                SYSTEMS BUILT
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-[var(--green)] sm:text-4xl">
                3.75
              </p>
              <p className="mt-1 font-mono text-xs text-[var(--gray-500)]">
                GPA (MS)
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="mx-auto mt-auto flex flex-col items-center gap-2 pt-12"
      >
        <span className="font-mono text-[10px] tracking-widest text-[var(--gray-600)]">
          SCROLL
        </span>
        <a href="#work">
          <ArrowDown size={16} className="animate-bounce text-[var(--gray-600)]" />
        </a>
      </motion.div>
    </section>
  );
}
