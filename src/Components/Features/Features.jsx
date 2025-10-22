import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Heading from "../UI/HeadingUI";
import {
  FaLightbulb,
  FaRocket,
  FaCode,
  FaPalette,
  FaBolt,
  FaMobileAlt,
} from "react-icons/fa";

export default function Features() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const inView = useInView(ref, { once: true, margin: "-100px" });

  const lines = [
    { word: "INNOVATIVE", icon: <FaLightbulb /> },
    { word: "CREATIVE", icon: <FaPalette /> },
    { word: "FAST", icon: <FaBolt /> },
    { word: "POWERFUL", icon: <FaRocket /> },
    { word: "DYNAMIC", icon: <FaCode /> },
  ];

  const xOffsets = [
    useTransform(scrollYProgress, [0, 1], [0, 250]),
    useTransform(scrollYProgress, [0, 1], [0, 450]),
    useTransform(scrollYProgress, [0, 1], [0, 650]),
    useTransform(scrollYProgress, [0, 1], [0, 850]),
    useTransform(scrollYProgress, [0, 1], [0, 1000]),
  ];

  const opacityMVs = lines.map((_, i) =>
    useTransform(scrollYProgress, [i * 0.1, i * 0.1 + 0.4], [0.3, 1])
  );

  return (
    <section
      ref={ref}
      className="relative bg-black flex flex-col justify-center px-6 md:px-20 overflow-hidden min-h-screen mt-40"
    >
      {inView && (
        <motion.div
          className="absolute inset-0 flex justify-center items-center pointer-events-none"
          style={{ perspective: 1000 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <motion.div
            className="text-[50vw] sm:text-[40vw] md:text-[30vw] lg:text-[25vw] font-extrabold text-gray-400/25 select-none"
            animate={{
              rotateX: [0, 360],
              rotateY: [0, 360],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            +
          </motion.div>
        </motion.div>
      )}

      <Heading text="Features" color="white" />

      <div className="relative z-10 max-w-6xl mx-auto ml-5 space-y-16">
        {lines.map((line, index) => {
          return (
            <motion.h2
              key={line}
              style={{
                x: xOffsets[index],
                opacity: opacityMVs[index],
              }}
              initial={{ opacity: 0.3, x: -150 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1.4,
                delay: index * 0.08,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="flex items-center gap-6 text-[13vw] sm:text-[10vw] md:text-[7vw] lg:text-[5.5vw] font-extrabold text-white leading-tight tracking-tight"
            >
              <motion.span
                className="text-[8vw] sm:text-[5vw] md:text-[3.5vw] "
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                {line.icon}
              </motion.span>
              {line.word}
            </motion.h2>
          );
        })}
      </div>
    </section>
  );
}
