import React from "react";
import { motion } from "framer-motion";
import { FaCrown, FaGem, FaRocket } from "react-icons/fa";
import Heading from "../UI/HeadingUI";

const Pricing = () => {
  const plans = [
    {
      title: "Starter",
      price: "$10/mo",
      icon: <FaGem className="text-4xl mb-3" />,
      features: ["1 Project", "Lorem"],
    },
    {
      title: "Pro",
      price: "$20/mo",
      icon: <FaCrown className="text-4xl mb-3" />,
      features: ["5 Projects", "Lorem"],
    },
    {
      title: "Elite",
      price: "$30/mo",
      icon: <FaRocket className="text-4xl mb-3" />,
      features: ["Unlimited Projects", "Lorem"],
    },
  ];

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.2,
      },
    },
  };

  const card = (i) => ({
    hidden: { opacity: 0, x: 150, rotateZ: 8, scale: 0.9 },
    visible: {
      opacity: 1,
      x: 0,
      rotateZ: 0,
      scale: 1,
      transition: {
        duration: 0.9,
        delay: i * 0.15,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  });

  return (
    <section
      className="relative min-h-screen overflow-hidden text-white py-24 px-6"
      id="pricing"
    >
      <Heading text="Pricing" color="white" />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 z-10"
      >
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            variants={card(i)}
            whileHover={{
              scale: 1.02,
              rotateZ: -1,
              y: -10,
              boxShadow: `0px 0px 35px rgba(255,255,255,0.15)`,
            }}
            className={`relative border border-white/20 rounded-3xl p-10 backdrop-blur-md transition-all duration-500 hover:border-white`}
          >
            <div className="flex flex-col items-center text-center">
              <div>{plan.icon}</div>
              <h3 className="text-3xl font-bold mt-3 mb-2">{plan.title}</h3>
              <p className="text-5xl font-extrabold mb-6">{plan.price}</p>
              <ul className="space-y-3 text-gray-300 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="text-lg">
                    {feature}
                  </li>
                ))}
              </ul>
              <motion.button
                whileHover={{ scale: 1.1 }}
                className="px-6 py-2 border border-white rounded-full text-white font-semibold shadow-lg hover:shadow-xl transition-all hover:cursor-pointer"
              >
                Choose Plan
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-0 left-0 w-full h-24"
      />
    </section>
  );
};

export default Pricing;
