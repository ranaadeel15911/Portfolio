'use client';
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

export default function About() {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={stagger}
      className="container grid gap-10 min-h-[calc(100vh-55px)] md:grid-cols-2 items-center py-12"
    >
      <motion.div variants={fadeUp} className="flex justify-center">
        <div className="relative w-[280px] sm:w-[380px] rounded-[2rem] overflow-hidden border border-[#02AAF1]/40 shadow-[0_0_60px_rgba(2,170,241,0.25)]">
          <Image
            src="/pic2.png"
            alt="Rana Adeel, Full Stack Developer"
            width={900}
            height={900}
            sizes="(max-width: 640px) 280px, 380px"
            className="w-full h-auto object-cover"
          />
        </div>
      </motion.div>
      <motion.div variants={fadeUp} className="flex flex-col gap-4">
        <h1 className="text-white text-3xl sm:text-4xl kanit-medium">
          About <span className="text-[#02AAF1]">Me</span>
        </h1>
        <h2 className="text-white text-xl sm:text-2xl kanit-medium">
          Full Stack Developer
        </h2>
        <p className="text-gray-300 leading-relaxed">
          I am Rana Adeel, a Web and Mobile App Developer. I build modern
          websites and mobile apps, and I help them rank higher and load
          faster with on-page SEO, technical SEO and performance optimization.
        </p>
        <p className="text-gray-300 leading-relaxed">
          I worked for 3 years as a Web and Mobile App Developer at LinkSol
          and for 1 year as a Frontend Developer at CoDev. I also worked as a
          QA at BrokerCentrics, and I have worked as a tester, so quality is
          part of everything I build. Across these roles I have delivered many
          projects.
        </p>
        <div className="grid grid-cols-3 gap-4 pt-2 max-w-md">
          <div>
            <p className="text-2xl font-bold text-[#02AAF1]">3 yrs</p>
            <p className="text-xs text-gray-400">at LinkSol</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#02AAF1]">1 yr</p>
            <p className="text-xs text-gray-400">at CoDev</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#02AAF1]">QA</p>
            <p className="text-xs text-gray-400">at BrokerCentrics</p>
          </div>
        </div>
        <div className="pt-2">
          <Link
            href="/contact"
            className="shayd inline-flex items-center h-11 px-6 text-black font-semibold rounded-2xl bg-[#02AAF1]"
          >
            Get In Touch
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
