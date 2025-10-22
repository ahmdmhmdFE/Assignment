import React from "react";
import { motion } from "framer-motion";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";
import FooterLinks from "./../UI/FooterLinks";

export default function Footer() {
  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.3 }}
      variants={footerVariants}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full text-gray-400 py-10"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Links */}
        <div className="flex flex-wrap gap-6 justify-center md:justify-start">
          <FooterLinks linkName="Home" linkUrl="#home" />
          <FooterLinks linkName="Pricing" linkUrl="#pricing" />
          <FooterLinks linkName="Testimonials" linkUrl="#testimonials" />
          <FooterLinks linkName="Blog" linkUrl="#blog" />
          <FooterLinks linkName="Contact" linkUrl="#contact" />
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 text-gray-400">
          <FooterLinks linkName={<FaFacebook />} linkUrl="#" />
          <FooterLinks linkName={<FaTwitter />} linkUrl="#" />
          <FooterLinks linkName={<FaLinkedin />} linkUrl="#" />
          <FooterLinks linkName={<FaInstagram />} linkUrl="#" />
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-6 text-center text-gray-500 text-sm">
        © 2025 | All rights reserved.
      </div>
    </motion.footer>
  );
}
