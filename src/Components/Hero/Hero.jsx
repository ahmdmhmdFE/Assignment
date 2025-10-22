import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Hero = () => {
  const { scrollYProgress } = useScroll();

  const yTopText = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const yBottomText = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0.4]);

  return (
    <section
      className="relative h-screen w-full bg-black text-[#f5f0e6] overflow-hidden"
      id="home"
    >
      <motion.div
        style={{ opacity }}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        className="absolute top-50 right-50 flex items-center gap-3"
      >
        <span className="border border-[#f5f0e6]/40 rounded-full px-4 py-1 text-xs tracking-widest">
          2020 — 2025
        </span>
        <span className="text-2xl font-bold">+X</span>
      </motion.div>

      <motion.h1
        style={{ y: yTopText, opacity }}
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute top-0 left-20 text-[11vw] leading-none font-extrabold"
      >
        Digtal <br /> Marketing
      </motion.h1>

      <motion.h2
        style={{ y: yBottomText, opacity }}
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.4, delay: 0.3, ease: "easeOut" }}
        className="absolute bottom-0 right-20 text-[11vw] leading-none font-extrabold text-right"
      >
        INTO <br /> EXPERIENCE
      </motion.h2>

      <motion.p
        style={{ opacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.8 }}
        className="absolute left-2/5 top-4/6 -translate-x-1/2 -translate-y-1/2 text-sm tracking-widest border border-[#f5f0e6]/40 rounded-full px-6 py-2"
      >
        LAST FIVE YEARS OF Marketing
      </motion.p>
    </section>
  );
};

export default Hero;
