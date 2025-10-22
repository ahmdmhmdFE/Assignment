import React from "react";
import { motion } from "framer-motion";

const Heading = ({ text = "Title", color = "color" }) => {
  return (
    <motion.h1
      animate={{
        opacity: [0.6, 1, 0.6],
        y: [0, -8, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={`relative z-10 text-${color} text-center text-[12vw] sm:text-[5vw] md:text-[8vw] lg:text-[6vw] font-extrabold tracking-widest mb-20`}
    >
      {text}
    </motion.h1>
  );
};

export default Heading;
