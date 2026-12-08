'use client';
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaCode,
  FaMobileAlt,
  FaSearch,
  FaCogs,
  FaTachometerAlt,
  FaBug,
  FaCheckCircle,
  FaArrowRight,
  FaBriefcase,
  FaGraduationCap,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { PiGithubLogoFill } from "react-icons/pi";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const services = [
  {
    icon: FaCode,
    title: "Website Development",
    text: "Modern, responsive websites and web apps built with React and Next.js, from landing pages to full business websites.",
  },
  {
    icon: FaMobileAlt,
    title: "Mobile App Development",
    text: "Mobile apps for iOS and Android with clean interfaces, smooth performance and a great user experience.",
  },
  {
    icon: FaSearch,
    title: "On-Page SEO",
    text: "On-page SEO that helps your pages rank: structure, content, meta tags, internal links and search-friendly markup.",
  },
  {
    icon: FaCogs,
    title: "Technical SEO",
    text: "Technical SEO audits and fixes covering site speed, crawlability, indexing, sitemaps and structured data.",
  },
  {
    icon: FaTachometerAlt,
    title: "Performance Optimization",
    text: "Faster load times and better Core Web Vitals through code, image and caching optimization.",
  },
  {
    icon: FaBug,
    title: "Testing and QA",
    text: "Careful manual testing and quality assurance, so what ships is stable, polished and ready for real users.",
  },
];

const experience = [
  {
    role: "Web and Mobile App Developer",
    company: "LinkSol",
    duration: "3 Years",
    text: "Built websites and mobile apps for clients, working across frontend and mobile development.",
  },
  {
    role: "Frontend Developer",
    company: "CoDev",
    duration: "1 Year",
    text: "Built responsive, user-focused frontend interfaces with modern JavaScript frameworks.",
  },
  {
    role: "Quality Assurance",
    company: "BrokerCentrics",
    duration: "QA Role",
    text: "Worked as a QA, testing web applications, reporting issues and helping ship reliable software.",
  },
];

const projects = [
  {
    image: "/pic3.jpeg",
    tag: "Automotive Website",
    title: "ArabiaWheel",
    text: "A live car website for browsing vehicles, built as an automotive site.",
    href: "https://arabiawheel.com",
  },
  {
    image: "/pic4.jpeg",
    tag: "Digital Marketing",
    title: "Digital Marketing Website",
    text: "A website built for digital marketing services and online promotion.",
    href: "https://muse.ai/s/digital-marketing-website-xmh74xm9hstg2/m6zGS6lLE1mJEMSKfFpqkZSfsTZjbAjDuSPa6wWsgqI",
  },
  {
    image: "/pic5.jpg",
    tag: "Gold Project",
    title: "Gold Hub",
    text: "A gold-related project.",
    href: null,
  },
  {
    image: "/pic6.jpg",
    tag: "Ecommerce Website",
    title: "iFashion",
    text: "An ecommerce website for fashion shopping online.",
    href: "https://ifashion.com.pk",
  },
  {
    image: "/pic7.jpg",
    tag: "Website",
    title: "Qurevanta",
    text: "A live website, available at qurevanta.com.",
    href: "https://qurevanta.com",
  },
];

const skills = [
  "Next.js",
  "React",
  "JavaScript",
  "Tailwind CSS",
  "Framer Motion",
  "Mobile App Development",
  "On-Page SEO",
  "Technical SEO",
  "Performance Optimization",
  "Quality Assurance and Testing",
];

const socials = [
  { icon: FaFacebookF, label: "Facebook" },
  { icon: FaLinkedinIn, label: "LinkedIn" },
  { icon: FaTwitter, label: "Twitter" },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="container grid grid-cols-1 lg:grid-cols-[1.15fr,0.85fr] items-center gap-10 min-h-[calc(100vh-75px)] py-12 overflow-hidden bg-black">
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="flex flex-col gap-4 text-white order-2 lg:order-1"
        >
          <motion.p
            variants={fadeUp}
            className="text-[#02AAF1] text-sm md:text-base font-semibold tracking-widest uppercase"
          >
            Hello, it is me
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="text-4xl md:text-5xl lg:text-6xl font-bold kanit-medium leading-tight"
          >
            Rana Adeel
          </motion.h1>
          <motion.h2
            variants={fadeUp}
            className="text-xl md:text-2xl lg:text-3xl font-bold anta-regular flex flex-wrap gap-2"
          >
            <span>And I am a</span>
            <Typewriter
              options={{
                wrapperClassName: "abcd",
                strings: [
                  "Full Stack Developer.",
                  "Web Developer.",
                  "Mobile App Developer.",
                  "SEO Specialist.",
                ],
                autoStart: true,
                loop: true,
                cursorClassName: "curs",
              }}
            />
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-gray-300 text-base md:text-lg max-w-xl leading-relaxed"
          >
            I build fast, modern websites and mobile apps, and I help them rank
            higher and load faster with on-page SEO, technical SEO and
            performance optimization.
          </motion.p>
          <motion.div variants={fadeUp} className="flex gap-3 pt-1">
            <a
              href="https://github.com/ranaadeel15911"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Rana Adeel on GitHub"
              className="border border-[#02AAF1] out size-10 grid place-items-center rounded-full hover:bg-[#02AAF1] transition-colors"
            >
              <PiGithubLogoFill color="#02AAF1" className="ins text-xl" />
            </a>
            {socials.map((s) => (
              <span
                key={s.label}
                aria-label={s.label}
                className="border border-[#02AAF1] out size-10 grid place-items-center rounded-full hover:bg-[#02AAF1] transition-colors"
              >
                <s.icon color="#02AAF1" className="ins" />
              </span>
            ))}
          </motion.div>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-2">
            <a
              href="#projects"
              className="shayd inline-flex items-center gap-2 px-6 h-12 text-black font-semibold rounded-2xl bg-[#02AAF1]"
            >
              View My Work <FaArrowRight />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 h-12 text-white font-semibold rounded-2xl border border-[#02AAF1] hover:bg-[#02AAF1] hover:text-black transition-colors"
            >
              Get In Touch
            </Link>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="grid grid-cols-3 gap-4 pt-6 max-w-lg"
          >
            <div>
              <p className="text-2xl md:text-3xl font-bold text-[#02AAF1]">3 yrs</p>
              <p className="text-xs md:text-sm text-gray-400">at LinkSol</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold text-[#02AAF1]">1 yr</p>
              <p className="text-xs md:text-sm text-gray-400">at CoDev</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold text-[#02AAF1]">Many</p>
              <p className="text-xs md:text-sm text-gray-400">projects done</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="flex justify-center order-1 lg:order-2"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-[280px] sm:w-[360px] lg:w-[420px] rounded-[2rem] overflow-hidden border border-[#02AAF1]/40 shadow-[0_0_60px_rgba(2,170,241,0.35)]"
          >
            <Image
              src="/pic1.png"
              alt="Rana Adeel, Web and Mobile App Developer"
              width={1533}
              height={1410}
              priority
              sizes="(max-width: 640px) 280px, (max-width: 1024px) 360px, 420px"
              className="w-full h-auto object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-5 pt-16">
              <p className="text-white font-semibold">Rana Adeel</p>
              <p className="text-[#02AAF1] text-sm">
                Web and Mobile App Developer
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-[#0a0a0a] py-20">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <motion.p variants={fadeUp} className="text-[#02AAF1] font-semibold tracking-widest uppercase text-sm">
              What I Do
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-white text-3xl md:text-4xl font-bold kanit-medium mt-2">
              Services Built Around Your Product
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-400 mt-3">
              From the first design to launch and beyond, I handle development,
              search visibility and performance in one place.
            </motion.p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((s) => (
              <motion.article
                key={s.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="bg-black border border-zinc-800 hover:border-[#02AAF1] rounded-2xl p-6 transition-colors"
              >
                <div className="size-12 grid place-items-center rounded-xl bg-[#02AAF1]/15 text-[#02AAF1] text-2xl mb-4">
                  <s.icon />
                </div>
                <h3 className="text-white text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.text}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="bg-black py-20">
        <div className="container max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.p variants={fadeUp} className="text-[#02AAF1] font-semibold tracking-widest uppercase text-sm">
              My Journey
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-white text-3xl md:text-4xl font-bold kanit-medium mt-2">
              Experience That Ships Real Products
            </motion.h2>
          </motion.div>
          <div className="space-y-6">
            {experience.map((job, i) => (
              <motion.article
                key={job.company}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 bg-[#0a0a0a] border border-zinc-800 rounded-2xl p-6"
              >
                <div className="shrink-0 size-12 grid place-items-center rounded-xl bg-[#02AAF1]/15 text-[#02AAF1] text-2xl">
                  {i === 2 ? <FaCheckCircle /> : <FaBriefcase />}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-white text-xl font-semibold">{job.role}</h3>
                    <span className="text-[#02AAF1] text-sm font-semibold bg-[#02AAF1]/10 px-3 py-1 rounded-full">
                      {job.duration}
                    </span>
                  </div>
                  <p className="text-[#02AAF1] font-medium mt-1">{job.company}</p>
                  <p className="text-gray-400 text-sm leading-relaxed mt-2">{job.text}</p>
                </div>
              </motion.article>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center text-gray-400 mt-10 flex items-center justify-center gap-2"
          >
            <FaGraduationCap className="text-[#02AAF1]" />
            Along the way I have delivered many projects across web, mobile and SEO.
          </motion.p>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="bg-[#0a0a0a] py-20">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <motion.p variants={fadeUp} className="text-[#02AAF1] font-semibold tracking-widest uppercase text-sm">
              Selected Work
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-white text-3xl md:text-4xl font-bold kanit-medium mt-2">
              Real Projects I Have Worked On
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-400 mt-3">
              A selection of real projects I have worked on.
            </motion.p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {projects.map((p) => (
              <motion.article
                key={p.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="bg-black border border-zinc-800 hover:border-[#02AAF1] rounded-2xl overflow-hidden transition-colors"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[#02AAF1] text-xs font-semibold tracking-widest uppercase">
                    {p.tag}
                  </span>
                  <h3 className="text-white text-xl font-semibold mt-2 mb-2">{p.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{p.text}</p>
                  {p.href ? (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${p.title} in a new tab`}
                      className="mt-4 inline-flex items-center gap-2 px-4 h-10 text-sm font-semibold text-black rounded-xl bg-[#02AAF1] hover:opacity-90 transition-opacity"
                    >
                      Visit Site <FaExternalLinkAlt className="text-xs" />
                    </a>
                  ) : (
                    <span className="mt-4 inline-flex items-center px-4 h-10 text-sm font-semibold text-gray-400 rounded-xl border border-zinc-700">
                      Link coming soon
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="bg-black py-20">
        <div className="container max-w-4xl text-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="text-[#02AAF1] font-semibold tracking-widest uppercase text-sm">
              My Toolkit
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-white text-3xl md:text-4xl font-bold kanit-medium mt-2 mb-10">
              Skills and Technologies
            </motion.h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="flex flex-wrap justify-center gap-3"
          >
            {skills.map((skill) => (
              <motion.span
                key={skill}
                variants={fadeUp}
                whileHover={{ scale: 1.06 }}
                className="px-5 py-2.5 rounded-full border border-zinc-700 bg-[#0a0a0a] text-gray-200 text-sm font-medium hover:border-[#02AAF1] hover:text-[#02AAF1] transition-colors"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-gray-400 mt-10 max-w-2xl mx-auto"
          >
            I also work as a tester, so every project is checked for quality
            before it reaches users.
          </motion.p>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section id="contact" className="bg-[#0a0a0a] py-20">
        <div className="container max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#02AAF1] via-[#01608B] to-black p-10 md:p-14 text-center"
          >
            <h2 className="text-white text-3xl md:text-4xl font-bold kanit-medium">
              Have a Project in Mind
            </h2>
            <p className="text-blue-100 mt-3 max-w-xl mx-auto">
              Need a website, a mobile app, better search rankings or a faster
              site? Let us build it together.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Link
                href="/contact"
                className="shayd inline-flex items-center gap-2 px-7 h-12 bg-white text-black font-semibold rounded-2xl"
              >
                Get In Touch <FaArrowRight />
              </Link>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-7 h-12 text-white font-semibold rounded-2xl border border-white/60 hover:bg-white/10 transition-colors"
              >
                See My Work
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
