import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { email } from "@/components/home/contact-links";

const experience: {
  company: string;
  role: string;
  period?: string;
  description: ReactNode;
  link?: string;
}[] = [
  {
    company: "Nirva Health",
    role: "Visual Designer (Full-time)",
    period: "Feb 2025 - Present",
    description: (
      <>
        Creating marketing creatives: Instagram carousels, emails, landing pages, brochures, and short-form video. Also shaping{" "}
        <Link
          href="https://drive.google.com/file/d/1gCKT6Pek0UFoE4uhLHN3ssx-sb7jNUlR/view?usp=sharing"
          target="_blank"
          className="text-foreground underline underline-offset-4 hover:text-sea transition-colors"
        >
          RemediLabs
        </Link>{" "}
        from architecture to final UI.
      </>
    ),
    link: "https://www.nirvahealth.com/",
  },
  {
    company: "Office Paglu",
    role: "Co-founder",
    period: "Feb 2026 - Present",
    description: "A print-on-demand tee brand for office people. I own the storefront, branding, and marketing.",
    link: "https://officepaglu.com/",
  },
  {
    company: "LearnNextDoor",
    role: "Visual Designer (Freelance)",
    period: "May 2026 - Jun 2026",
    description: "Owned phase 1 of a hyperlocal class discovery platform, from user flows to UI.",
  },
  {
    company: "Playto",
    role: "UI/UX Designer (Freelance)",
    period: "May 2025 - Dec 2025",
    description: "Built the design language and prototypes for a mobile-first creator learning platform.",
    link: "https://www.playto.so/",
  },
  {
    company: "Bumbi",
    role: "UI/UX Designer (Freelance)",
    period: "Dec 2024 - Jan 2025",
    description: "Created the brand identity and full UI system for a social community app.",
  },
  {
    company: "Marcadors Marketing",
    role: "Motion Graphics Designer (Internship)",
    period: "Jan 2023 - May 2023",
    description: "Animated motion graphics and videos for client social campaigns.",
    link: "https://www.marcadors.com/",
  },
];

const education = [
  {
    degree: "Bachelors in Fine Arts, Animation",
    institution: "Amity University Noida",
    period: "2020 - 2024",
    note: "Motion Graphics, Video Editing & Graphic Illustration | CGPA 8.90",
  },
];

const skills = ["Product design, branding, and motion.", "Figma, Framer, After Effects, and Photoshop."];

export function AboutContent() {
  return (
    <div className="space-y-12">
      <header>
        <div className="about-portrait">
          <Image src="/Mistu.png" alt="Mistu" width={500} height={355} />
        </div>
        <h2 className="painted mt-6 text-5xl md:text-6xl">I&apos;m Mistu</h2>
        <p className="mt-3 max-w-md text-xl text-foreground/75">
          A wave of design, empathy, and just the right amount of chaos. Designer by day, co-founder of a tee
          brand the rest of the time.
        </p>
        <p className="mt-3 text-foreground/75">Based in India, with 3+ years of experience.</p>
      </header>

      <section>
        <h3 className="drawer-heading">Experience</h3>
        <ul className="space-y-7">
          {experience.map((job) => (
            <li key={job.company}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                {job.link ? (
                  <Link
                    href={job.link}
                    target="_blank"
                    className="text-lg font-semibold underline decoration-[#ffd23f] decoration-2 underline-offset-4 hover:text-sea"
                  >
                    {job.company}
                  </Link>
                ) : (
                  <p className="text-lg font-semibold">{job.company}</p>
                )}
                <p className="text-sm text-foreground/70">{job.period}</p>
              </div>
              <p className="text-foreground/75">{job.role}</p>
              <p className="mt-1 text-foreground/75">{job.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="drawer-heading">Education</h3>
        {education.map((course) => (
          <div key={course.degree}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <p className="text-lg font-semibold">{course.degree}</p>
              <p className="text-sm text-foreground/70">{course.period}</p>
            </div>
            <p className="text-foreground/75">{course.institution}</p>
            <p className="mt-1 text-foreground/75">{course.note}</p>
          </div>
        ))}
      </section>

      <section>
        <h3 className="drawer-heading">Skills</h3>
        {skills.map((line) => (
          <p key={line} className="text-lg text-foreground/80">{line}</p>
        ))}
      </section>

      <a href={`mailto:${email}`} className="gouache-button">
        Let&apos;s chat
      </a>
    </div>
  );
}
