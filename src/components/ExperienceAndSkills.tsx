"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Cpu, GraduationCap } from "lucide-react";
import { EXPERIENCE, PROFILE, SKILL_GROUPS } from "@/data/portfolio";

export default function ExperienceAndSkills() {
  return (
    <section id="experience" className="py-14 sm:py-20 border-t border-zinc-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-20">
        {/* Experience & Education */}
        <div>
          <div className="space-y-2 mb-10">
            <p className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-amber-400">
              <Briefcase className="w-3.5 h-3.5" />
              Experience &amp; Education
            </p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-50">
              Engineering Background
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {EXPERIENCE.map((exp, idx) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-3xl bg-zinc-900/75 border border-zinc-800/80 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.2)] flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
                      {exp.company}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-zinc-800 text-[11px] font-mono text-zinc-300">
                      {exp.period}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-zinc-100">
                    {exp.role}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {exp.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-zinc-950/80 border border-zinc-800 text-[11px] font-mono text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.16 }}
              className="rounded-3xl bg-gradient-to-br from-zinc-900/90 to-zinc-950 border border-zinc-800/80 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.2)] flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-emerald-400">
                    <GraduationCap className="w-4 h-4" />
                    Education
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-mono text-emerald-300">
                    Ongoing
                  </span>
                </div>
                <h3 className="text-lg font-bold tracking-tight text-zinc-100">
                  {PROFILE.education}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Focused on Machine Learning, Deep Learning, Generative AI, and
                  production full-stack engineering with a strong build-first mindset.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-5">
                {["AI / ML", "Distributed Systems", "Cloud Native"].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg bg-zinc-950/80 border border-zinc-800 text-[11px] font-mono text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Skills Bento */}
        <div id="skills">
          <div className="space-y-2 mb-10">
            <p className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-amber-400">
              <Cpu className="w-3.5 h-3.5" />
              Technical Arsenal
            </p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-50">
              Skills &amp; Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-3xl bg-zinc-900/75 border border-zinc-800/80 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.2)]"
              >
                <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-zinc-300 mb-4">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-xl bg-zinc-950/80 border border-zinc-800/90 text-xs font-medium text-zinc-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
