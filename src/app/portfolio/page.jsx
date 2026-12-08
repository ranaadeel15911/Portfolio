'use client';
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const projects = [
  {
    title: "Personal Portfolio",
    accent: "Portfolio",
    image: "/pic3.jpeg",
    alt: "Personal Portfolio project",
    href: "https://portfolio-7gz3fi8vy-rana-adeels-projects.vercel.app/",
    text: "My own portfolio website, built with Next.js and Tailwind CSS, showing my work and experience.",
  },
  {
    title: "Complete Authentication",
    accent: "Authentication",
    image: "/pic4.jpeg",
    alt: "Complete Authentication project",
    href: "https://authent-nextjs.vercel.app/",
    text: "A complete sign-up and login system with authentication for web apps.",
  },
  {
    title: "Blog Webapp",
    accent: "Webapp",
    image: "/pic5.jpg",
    alt: "Blog Webapp project",
    href: "https://blog-frontend-psi-six.vercel.app/",
    text: "A blog web app to read and publish posts.",
  },
  {
    title: "Ecommerce Webapp",
    accent: "Webapp",
    image: "/pic6.jpg",
    alt: "Ecommerce Webapp project",
    href: "https://admin-panel-three-steel.vercel.app/",
    text: "An ecommerce web app with an admin panel to manage products and orders.",
  },
  {
    title: "Contact Form",
    accent: "Form",
    image: "/pic7.jpg",
    alt: "Contact Form project",
    href: "https://contact-frontend-one.vercel.app/",
    text: "A contact form frontend that sends messages from a website.",
  },
  {
    title: "Pagination Integration",
    accent: "Integration",
    image: "/pic8.png",
    alt: "Pagination Integration project",
    href: "https://pagination-5git.vercel.app/",
    text: "A web app showing pagination working across pages of data.",
  },
];

const featuredProjects = [
  {
    title: "ArabiaWheel",
    accent: "Automotive",
    image: "/pic3.jpeg",
    alt: "ArabiaWheel car website",
    href: "https://arabiawheel.com",
    text: "A live car website for browsing vehicles, built as an automotive site.",
  },
  {
    title: "Digital Marketing Website",
    accent: "Marketing",
    image: "/pic4.jpeg",
    alt: "Digital Marketing Website project",
    href: "https://muse.ai/s/digital-marketing-website-xmh74xm9hstg2/m6zGS6lLE1mJEMSKfFpqkZSfsTZjbAjDuSPa6wWsgqI",
    text: "A website built for digital marketing services and online promotion.",
  },
  {
    title: "Gold Hub",
    accent: "Gold",
    image: "/pic5.jpg",
    alt: "Gold Hub project",
    href: null,
    text: "A gold-related project.",
  },
  {
    title: "iFashion",
    accent: "Ecommerce",
    image: "/pic6.jpg",
    alt: "iFashion ecommerce website",
    href: "https://ifashion.com.pk",
    text: "An ecommerce website for fashion shopping online.",
  },
  {
    title: "Qurevanta",
    accent: "Website",
    image: "/pic7.jpg",
    alt: "Qurevanta website",
    href: "https://qurevanta.com",
    text: "A live website, available at qurevanta.com.",
  },
];

export default function Portfolio() {
  return (
    <div className="container flex flex-col gap-8 min-h-[calc(100vh-55px)] py-12">
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-white font-bold text-3xl md:text-4xl text-center"
      >
        Latest <span className="text-main">Projects</span>
      </motion.div>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
        className="w-full"
      >
        <h2 className="text-white font-bold text-2xl text-center mb-6">
          Featured <span className="text-main">Projects</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-white">
          {featuredProjects.map((project) => (
            <motion.article
              key={project.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="relative rounded-2xl overflow-hidden border border-[#02AAF1]/50 hover:border-[#02AAF1] bg-black transition-colors h-72 sm:h-80"
            >
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 p-5 text-center">
                <h2 className="font-bold anta-regular text-2xl text-shadow">
                  {project.title}{" "}
                  <span className="text-main">{project.accent}</span>
                </h2>
                <p className="text-gray-200 anta-regular text-sm leading-relaxed">
                  {project.text}
                </p>
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} in a new tab`}
                    className="border size-12 cursor-pointer bg-white rounded-full grid place-items-center hover:bg-[#02AAF1] transition-colors"
                  >
                    <FaExternalLinkAlt color="black" />
                  </a>
                ) : (
                  <span className="inline-flex items-center px-4 h-10 text-sm font-semibold text-gray-300 rounded-full border border-zinc-600">
                    Link coming soon
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
        <h2 className="text-white font-bold text-2xl text-center mt-12 mb-6">
          More <span className="text-main">Projects</span>
        </h2>
      </motion.div>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-white"
      >
        {projects.map((project) => (
          <motion.article
            key={project.title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="relative rounded-2xl overflow-hidden border border-zinc-800 hover:border-[#02AAF1] bg-black transition-colors h-72 sm:h-80"
          >
            <Image
              src={project.image}
              alt={project.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 p-5 text-center">
              <h2 className="font-bold anta-regular text-2xl text-shadow">
                {project.title.replace(` ${project.accent}`, "")}{" "}
                <span className="text-main">{project.accent}</span>
              </h2>
              <p className="text-gray-200 anta-regular text-sm leading-relaxed">
                {project.text}
              </p>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} in a new tab`}
                className="border size-12 cursor-pointer bg-white rounded-full grid place-items-center hover:bg-[#02AAF1] transition-colors"
              >
                <FaExternalLinkAlt color="black" />
              </a>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </div>
  );
}
