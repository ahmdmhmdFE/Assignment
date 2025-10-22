import React from "react";
import { motion } from "framer-motion";
import Heading from "./../UI/HeadingUI";

const blogs = [
  {
    title: "Digtal Marketing",
    desc: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
  },
  {
    title: "Digtal Marketing",
    desc: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
  },
  {
    title: "Digtal Marketing",
    desc: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
  },
  {
    title: "Digtal Marketing",
    desc: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
  },
];

const Blog = () => {
  return (
    <section className="bg-white py-28 text-black overflow-hidden" id="blog">
      <Heading text="Blogs" color="black" />

      <div className="relative max-w-5xl mx-auto space-y-16">
        {blogs.map((post, index) => (
          <motion.div
            key={index}
            className={`p-10 rounded-2xl shadow-lg bg-gray-50 border border-gray-100 cursor-pointer ${
              index % 2 === 0 ? "ml-auto" : "mr-auto"
            } w-[90%] md:w-[70%]`}
            initial={{
              opacity: 0,
              y: 150,
              x: index % 2 === 0 ? 100 : -100,
              rotate: index % 2 === 0 ? 6 : -6,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              x: 0,
              rotate: 0,
            }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 15,
              duration: 1,
              delay: index * 0.2,
            }}
            whileHover={{
              scale: 1.03,
              y: -10,
              boxShadow: "0px 15px 30px rgba(0,0,0,0.1)",
            }}
          >
            <h3 className="text-2xl font-semibold mb-3">{post.title}</h3>
            <p className="text-gray-600">{post.desc}</p>
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="mt-6 px-5 py-2 bg-gray-500 text-white rounded-xl shadow-md hover:cursor-pointer"
            >
              Read More
            </motion.button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Blog;
