"use client";

import { Section, SectionHeader } from "@/components/ui/section";
import { GlowCard } from "@/components/ui/animated-card";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import { Briefcase, GraduationCap, MapPin, Calendar, ExternalLink } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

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
          className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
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

const skills = [
  { category: "UX & Product Design", items: ["Wireframing", "User Flows", "Interaction Design", "UX Research & Planning", "Hi-Fi Prototyping", "Design Systems"] },
  { category: "Visual & Brand", items: ["Brand Identity", "Typography", "Social Media Design", "Pitch Decks", "Graphic Illustration"] },
  { category: "Motion", items: ["Motion Graphics", "Video Editing", "Lottie Animations"] },
  { category: "Collaboration", items: ["Design-to-Dev Handoff", "Cross-functional Communication"] },
  { category: "Tools", items: ["Figma", "Framer", "After Effects", "Photoshop", "Mixpanel", "Microsoft Clarity", "Higgsfield", "Nano Banana Pro"] },
];

export function About() {
  return (
    <Section id="about" className="bg-card/80">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader
          number="02"
          title="About Me"
          subtitle="Designer by day, co-founder of a tee brand the rest of the time."
        />

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <GlowCard className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Briefcase className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-display font-bold">Experience</h3>
              </div>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <motion.div
                    key={exp.company}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group"
                  >
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-2 sm:gap-4">
                      <div>
                        {exp.link ? <Link
                          href={exp.link}
                          target="_blank"
                          className="inline-flex items-center gap-2 text-lg font-semibold group-hover:text-primary transition-colors"
                        >
                          {exp.company}
                          <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link> : <p className="text-lg font-semibold group-hover:text-primary transition-colors">{exp.company}</p>}
                        <p className="text-muted-foreground">{exp.role}</p>
                        <p className="text-sm text-muted-foreground mt-1">{exp.description}</p>
                      </div>
                      {exp.period && (
                        <Badge variant="outline" className="shrink-0 whitespace-nowrap">
                          {exp.period}
                        </Badge>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlowCard>

            <GlowCard className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10">
                  <GraduationCap className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-display font-bold">Education</h3>
              </div>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-2 sm:gap-4">
                      <div>
                        <h4 className="text-lg font-semibold">{edu.degree}</h4>
                        <p className="text-muted-foreground">{edu.institution}</p>
                        {edu.note && (
                          <Badge variant="ghost" className="mt-2">
                            {edu.note}
                          </Badge>
                        )}
                      </div>
                      <Badge variant="outline" className="shrink-0 whitespace-nowrap">
                        {edu.period}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlowCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <GlowCard className="p-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-semibold">India</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Experience</p>
                    <p className="font-semibold">3+ Years</p>
                  </div>
                </div>
              </div>
            </GlowCard>

            <GlowCard className="p-8">
              <h3 className="text-xl font-display font-bold mb-6">Skills</h3>
              <div className="space-y-6">
                {skills.map((skillGroup, index) => (
                  <motion.div
                    key={skillGroup.category}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <p className="text-sm text-muted-foreground mb-2">{skillGroup.category}</p>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlowCard>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

