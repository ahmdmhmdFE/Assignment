import React, { useState } from "react";
import { motion } from "framer-motion";
import Heading from "./../UI/HeadingUI";

export default function ContactSection() {
  const [sent, setSent] = useState(false);

  const inputVariants = {
    hidden: (i) => ({
      opacity: 0,
      x: i % 2 === 0 ? -150 : 150,
      rotate: i % 2 === 0 ? -4 : 4,
    }),
    visible: (i) => ({
      opacity: 1,
      x: 0,
      rotate: 0,
      transition: {
        delay: i * 0.2,
        type: "spring",
        stiffness: 120,
        damping: 14,
      },
    }),
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <section
      className="relative bg-white py-28 px-6 overflow-hidden"
      id="contact"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      />

      <div className="relative max-w-3xl mx-auto z-10">
        <Heading text="Contact Us" color="black" />

        <motion.form
          onSubmit={handleSubmit}
          className="space-y-6"
          initial="hidden"
          whileInView="visible"
        >
          {["Full Name", "Email Address", "Subject", "Your Message"].map(
            (label, i) => (
              <motion.div key={i} custom={i} variants={inputVariants}>
                {label !== "Your Message" ? (
                  <input
                    type="text"
                    placeholder={label}
                    required
                    className="w-full px-6 py-4 bg-gray-100 text-gray-900 rounded-2xl focus:outline-none focus:ring-1 focus:ring-gray-400 transition-all duration-300 placeholder-gray-500 shadow-sm hover:shadow-md"
                  />
                ) : (
                  <textarea
                    rows="4"
                    placeholder={label}
                    required
                    className="w-full px-6 py-4 bg-gray-100 text-gray-900 rounded-2xl focus:outline-none focus:ring-1 focus:ring-gray-400 transition-all duration-300 placeholder-gray-500 shadow-sm hover:shadow-md"
                  ></textarea>
                )}
              </motion.div>
            )
          )}

          <motion.button
            type="submit"
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{ scale: 0.95 }}
            animate={
              sent
                ? {
                    scale: [1, 1.2, 1],
                    backgroundColor: "#22c55e",
                    transition: { duration: 0.6 },
                  }
                : {}
            }
            className={`mt-6 w-full font-semibold py-4 rounded-2xl text-lg transition-all hover:cursor-pointer duration-300 ${
              sent
                ? "bg-gray-700 text-white"
                : "bg-gray-500 text-white hover:bg-gray-700"
            }`}
          >
            {sent ? "Message Sent" : "Send Message"}
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
