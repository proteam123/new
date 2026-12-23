import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import {
  KEY_ACHIEVEMENTS,
  PORTFOLIO_OWNER,
  PROFESSIONAL_EXPERIENCES,
} from "@/data/portfolioData";

export default function Blog() {
  return (
    <section id="experience" className="py-20 border-t border-border/60">
      <div className="container space-y-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="space-y-3"
        >
          <span className="inline-block text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Background
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-foreground">
            Professional Experience
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl">
            Applied AI engineering, backend API architecture, and machine learning pipelines.
          </p>
        </motion.div>

        {/* Experience */}
        <div className="space-y-6">
          {PROFESSIONAL_EXPERIENCES.map((exp) => (
            <div
              key={`${exp.role}-${exp.organization}`}
              className="group p-7 md:p-8 rounded-xl bg-card/80 backdrop-blur-sm border border-border hover:border-foreground/25 transition-colors duration-200"
            >
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-accent/10">
                    <Briefcase className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                    <p className="text-sm text-accent font-semibold">{exp.organization}</p>
                    <p className="text-sm text-muted-foreground">{exp.period}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  {exp.summary && (
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {exp.summary}
                    </p>
                  )}
                  <ul className={`space-y-2 ${exp.summary ? "mt-4" : ""}`}>
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="text-accent mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-4">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-accent/10 text-accent font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Key Achievements */}
        <div className="mt-12 pt-12 border-t border-border space-y-6">
          <h3 className="text-2xl font-bold text-foreground">Key Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {KEY_ACHIEVEMENTS.map((achievement) => (
              <div key={achievement.title} className="p-6 rounded-lg bg-card border border-border">
                <div className="text-3xl font-bold text-accent mb-2">{achievement.value}</div>
                <p className="text-sm text-foreground font-semibold">{achievement.title}</p>
                <p className="text-xs text-muted-foreground mt-2">{achievement.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Summary */}
        <div className="mt-12 pt-12 border-t border-border space-y-6">
          <h3 className="text-2xl font-bold text-foreground">Professional Summary</h3>
          <div className="p-6 rounded-lg bg-accent/5 border border-accent/20">
            <p className="text-foreground leading-relaxed">
              {PORTFOLIO_OWNER.professionalSummary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
