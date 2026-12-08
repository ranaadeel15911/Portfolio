'use client';
import React from "react";
import { FaCode, FaBug } from "react-icons/fa";
import { FaDatabase } from "react-icons/fa6";
import { SiBackendless } from "react-icons/si";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const services = [
  {
    icon: FaCode,
    title: "Frontend Technologies",
    text: "I build responsive, user-focused interfaces with modern frontend tools and CSS libraries.",
    tech: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Bootstrap", "Tailwind CSS"],
  },
  {
    icon: SiBackendless,
    title: "Backend Technologies",
    text: "I build server-side logic and APIs that power web apps, with clean and reliable code.",
    tech: ["Node.js", "JavaScript", "Express", "Next.js"],
  },
  {
    icon: FaDatabase,
    title: "Database Technologies",
    text: "I work with cloud databases for storing and serving app data, from setup to deployment.",
    tech: ["MongoDB", "MongoDB Atlas", "Firebase"],
  },
  {
    icon: FaBug,
    title: "QA and Testing",
    text: "I test web apps with automated and manual testing, from my QA work at BrokerCentrics, so releases are stable and reliable.",
    tech: ["Katalon Studio", "Selenium", "Manual Testing"],
  },
];

export default function Services() {
  return (
    <div className="container flex flex-col gap-10 min-h-[calc(100vh-55px)] py-12">
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-white font-bold text-3xl md:text-4xl text-center"
      >
        Our <span className="text-main">Services</span>
      </motion.div>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6"
      >
        {services.map((service) => (
          <motion.article
            key={service.title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="rounded-2xl bg-[#313643] border border-zinc-700 hover:border-[#02AAF1] transition-colors p-6 sm:p-7 flex flex-col items-center text-center gap-3 min-h-[320px]"
          >
            <div className="size-14 grid place-items-center rounded-2xl bg-[#02AAF1]/15">
              <service.icon className="text-main text-4xl" />
            </div>
            <h2 className="text-white font-bold text-xl">{service.title}</h2>
            <p className="text-gray-200 text-sm leading-relaxed">{service.text}</p>
            <div className="flex flex-wrap justify-center gap-2 mt-auto pt-2">
              {service.tech.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full bg-black/40 border border-zinc-600 text-xs font-medium text-gray-100"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </div>
  );
}
