import { motion } from "motion/react";

import { personalInfo } from "../../data/portfolio-data";
import Parallax from "../motion/Parallax";
import Reveal from "../motion/Reveal";
import { DownloadIcon, ExternalLinkIcon, GithubIcon, LinkedinIcon, MailIcon, MapPinIcon } from "../ui/Icons";

const links = [
  { label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}`, icon: MailIcon, tone: "bg-clay" },
  { label: "GitHub", value: "mustafamadjid", href: personalInfo.githubUrl, icon: GithubIcon, tone: "bg-sky" },
  { label: "LinkedIn", value: "Athaullah Mustafa Madjid", href: personalInfo.linkedinUrl, icon: LinkedinIcon, tone: "bg-sage" },
];

const ContactSection = () => (
  <section id="contact" className="relative isolate scroll-mt-20 overflow-hidden py-20 lg:py-32">
    <Parallax distance={90} rotate={25} className="pointer-events-none absolute right-[8%] top-6 -z-10 md:top-16">
      <span aria-hidden="true" className="block size-16 rounded-2xl bg-wheat md:size-32 md:rounded-[2rem]" />
    </Parallax>
    <Parallax distance={-70} className="pointer-events-none absolute bottom-4 right-[8%] -z-10 md:bottom-10 md:left-[3%] md:right-auto">
      <span aria-hidden="true" className="block size-16 rounded-full bg-mauve md:size-24" />
    </Parallax>

    <div className="shell">
      <Reveal>
        <p className="eyebrow">Contact</p>
        <h2 className="mt-4 max-w-4xl text-5xl font-extrabold leading-none tracking-tight sm:text-7xl">Let's talk about what you are building.</h2>
        <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-muted">
          <MapPinIcon className="size-5" />
          {personalInfo.location}
        </p>
      </Reveal>

      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {links.map(({ label, value, href, icon: Icon, tone }, index) => (
          <li key={label}>
            <Reveal delay={index * 0.08} className="h-full">
              <motion.a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                whileHover={{ y: -8, rotate: index === 1 ? 1 : -1 }}
                className={`flex h-full flex-col rounded-3xl p-7 shadow-soft ${tone}`}
              >
                <span className="flex items-center justify-between">
                  <Icon className="size-7" />
                  <ExternalLinkIcon className="size-5" />
                </span>
                <span className="mt-10 text-sm font-bold">{label}</span>
                <span className="mt-1 break-words font-display text-xl font-extrabold">{value}</span>
              </motion.a>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal>
        <a href={personalInfo.resumeUrl} download className="btn-solid mt-8">
          Download CV
          <DownloadIcon className="size-4" />
        </a>
      </Reveal>
    </div>
  </section>
);

export default ContactSection;
