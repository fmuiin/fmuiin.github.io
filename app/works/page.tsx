import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  BriefcaseBusiness,
  FileSpreadsheet,
  HeartPulse,
  ShieldCheck,
  Ticket,
  type LucideIcon,
} from "lucide-react";
import { projects } from "@/content/data/projects";

const covers: Record<
  string,
  { icon: LucideIcon; background: string; dark?: boolean }
> = {
  "wmedia-ticketing-system": {
    icon: Ticket,
    background: "linear-gradient(135deg,#0c5259,#17908a)",
  },
  "trustevolve-ai": {
    icon: ShieldCheck,
    background: "linear-gradient(135deg,#ffc72c,#ff9d3c)",
    dark: true,
  },
  careerlift: {
    icon: BriefcaseBusiness,
    background: "linear-gradient(135deg,#c9e86b,#8fd694)",
    dark: true,
  },
  growthpedia: {
    icon: BookOpen,
    background: "linear-gradient(135deg,#083c42,#0c5259)",
  },
  "blips-life": {
    icon: HeartPulse,
    background: "linear-gradient(135deg,#e9f3f1,#b8dcd5)",
    dark: true,
  },
  "reinsurance-management-system": {
    icon: FileSpreadsheet,
    background: "linear-gradient(135deg,#0f6f6c,#083c42)",
  },
};

export const metadata: Metadata = {
  title: "Works",
  description: "Projects and works by Fathul Muiin",
};

export default function WorksPage() {
  return (
    <>
      <h1
        className="text-3xl font-bold mb-2"
        style={{ color: "var(--color-heading)" }}
      >
        Works
      </h1>
      <p className="mb-8" style={{ color: "var(--color-text-muted)" }}>
        Projects I&apos;ve built throughout my career — from enterprise systems
        to AI-powered platforms.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {projects.map((project) => {
          const cover = covers[project.slug];
          const Icon = cover?.icon ?? BriefcaseBusiness;
          return (
            <Link
              key={project.slug}
              href={`/works/${project.slug}`}
              className="group block rounded-3xl overflow-hidden border border-border transition-transform hover:-translate-y-1 no-underline hover:no-underline"
              style={{ backgroundColor: "var(--color-card)" }}
            >
              {/* Thumbnail */}
              <div
                className="aspect-video w-full flex items-center justify-center text-4xl"
                style={{
                  background: cover?.background ?? "var(--grad-brand)",
                  color: cover?.dark ? "var(--brand-ink)" : "var(--brand-sun)",
                }}
                aria-hidden="true"
              >
                <Icon size={64} strokeWidth={1.6} />
              </div>
              {/* Info */}
              <div className="p-5">
                <h3
                  className="font-semibold text-base mb-1 group-hover:underline"
                  style={{ color: "var(--color-heading)" }}
                >
                  {project.title}
                </h3>
                <p
                  className="text-sm line-clamp-2"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: "var(--color-surface)",
                        color: "var(--color-accent)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
