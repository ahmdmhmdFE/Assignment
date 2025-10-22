import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";
import Heading from "./../UI/HeadingUI";

const testimonials = [
  {
    name: "Ahmed",
    text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
  },
  {
    name: "Mohamed",
    text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
  },
  {
    name: "Ahmed",
    text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-100px" });

  const directions = [
    { x: -150, y: 0 },
    { x: 150, y: 0 },
    { x: 0, y: 150 },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.3,
      },
    },
  };

  const cardVariants = (dir) => ({
    hidden: { opacity: 0, x: dir.x, y: dir.y, rotate: dir.x ? 8 : -8 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 0,
      transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] },
    },
  });

  return (
    <section
      ref={ref}
      className="relative py-32 bg-white overflow-hidden"
      id="testimonials"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <Heading text="Testimonials" color="black" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants(directions[index % directions.length])}
              className="bg-gray-50 rounded-3xl shadow-2xl p-8 flex flex-col items-center text-gray-800 hover:-translate-y-3 transition-all duration-700 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
            >
              <FaQuoteLeft className="text-3xl text-gray-400 mb-4" />
              <p className="text-lg italic mb-6 text-center">{item.text}</p>
              <h4 className="font-bold text-xl">{item.name}</h4>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
