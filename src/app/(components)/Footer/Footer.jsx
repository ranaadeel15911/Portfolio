import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { PiGithubLogoFill } from "react-icons/pi";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

const services = [
  "Website Development",
  "Mobile App Development",
  "On-Page SEO",
  "Technical SEO",
  "Performance Optimization",
];

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-zinc-800 text-gray-400">
      <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14">
        <div>
          <p className="text-white text-2xl font-bold kanit-medium">
            Rana Adeel<span className="text-[#02AAF1]">.</span>
          </p>
          <p className="text-sm leading-relaxed mt-3">
            Web and Mobile App Developer building fast, modern websites and
            mobile apps, with on-page SEO, technical SEO and performance
            optimization.
          </p>
          <div className="flex gap-3 mt-5">
            <a
              href="https://github.com/ranaadeel15911"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Rana Adeel on GitHub"
              className="border border-[#02AAF1] out size-9 grid place-items-center rounded-full hover:bg-[#02AAF1] transition-colors"
            >
              <PiGithubLogoFill color="#02AAF1" className="ins text-lg" />
            </a>
            <span
              aria-label="Facebook"
              className="border border-[#02AAF1] out size-9 grid place-items-center rounded-full hover:bg-[#02AAF1] transition-colors"
            >
              <FaFacebookF color="#02AAF1" className="ins" />
            </span>
            <span
              aria-label="LinkedIn"
              className="border border-[#02AAF1] out size-9 grid place-items-center rounded-full hover:bg-[#02AAF1] transition-colors"
            >
              <FaLinkedinIn color="#02AAF1" className="ins" />
            </span>
            <span
              aria-label="Twitter"
              className="border border-[#02AAF1] out size-9 grid place-items-center rounded-full hover:bg-[#02AAF1] transition-colors"
            >
              <FaTwitter color="#02AAF1" className="ins" />
            </span>
          </div>
        </div>
        <div>
          <p className="text-white font-semibold mb-4">Quick Links</p>
          <ul className="space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-[#02AAF1] transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-white font-semibold mb-4">Services</p>
          <ul className="space-y-2 text-sm">
            {services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-white font-semibold mb-4">Experience</p>
          <ul className="space-y-2 text-sm">
            <li>Web and Mobile App Developer, LinkSol, 3 Years</li>
            <li>Frontend Developer, CoDev, 1 Year</li>
            <li>Quality Assurance, BrokerCentrics</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-zinc-800">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-2 py-5 text-xs">
          <p>Copyright 2026 Rana Adeel. All rights reserved.</p>
          <p>
            Built with Next.js and Tailwind CSS. View the code on{" "}
            <a
              href="https://github.com/ranaadeel15911"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#02AAF1] hover:underline"
            >
              GitHub
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
