import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { GitHubIcon } from "@/components/brand-icons";
import { Chips } from "@/components/chips";
import type { Project } from "@/data/profile";
import { asset } from "@/lib/site";

type ProjectCardProps = {
  project: Project;
  /** Kartu prioritas: nama lebih besar, rincian di kolom kanan pada layar lebar. */
  isLead?: boolean;
  className?: string;
};

function ProjectLink({ link }: { link: NonNullable<Project["link"]> }) {
  const isCode = link.kind === "code";

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener"
      className={`button self-start ${isCode ? "button-outline" : "button-primary"}`}
    >
      {isCode && <GitHubIcon />}
      {link.label}
      {!isCode && <ExternalLink className="size-4" aria-hidden="true" />}
      <span className="sr-only">(tab baru)</span>
    </a>
  );
}

function getNameSize(isLead: boolean, isFeatured: boolean) {
  if (isLead) return "text-4xl lg:text-5xl";
  return isFeatured ? "text-2xl lg:text-3xl" : "text-lg";
}

export function ProjectCard({ project, isLead = false, className = "" }: ProjectCardProps) {
  const { name, subtitle, role, period, purpose, contribution, technologies, link, image, featured } = project;

  return (
    <article data-reveal className={`card card-lift flex flex-col overflow-hidden ${className}`}>
      {image && (
        <Image
          src={asset(image.src)}
          width={1280}
          height={720}
          alt={image.alt}
          className="aspect-video w-full border-b border-line object-cover object-top"
        />
      )}
      <div className={`grid flex-1 gap-5 p-6 ${isLead ? "sm:p-8 lg:grid-cols-[5fr_7fr] lg:gap-12" : "grid-rows-[auto_1fr]"}`}>
        <div>
          <h3 className={`leading-tight font-extrabold tracking-tight ${getNameSize(isLead, featured)}`}>{name}</h3>
          {subtitle && <p className="mt-1.5 leading-snug font-semibold">{subtitle}</p>}
          <p className="mt-2 text-[0.9375rem] text-soft">
            {role}
            <br />
            {period}
          </p>
        </div>
        <div className="flex flex-col gap-5">
          <div className="space-y-3 text-soft">
            {purpose && (
              <p>
                <strong className="block font-semibold text-ink">Fungsi</strong>
                {purpose}
              </p>
            )}
            <p>
              <strong className="block font-semibold text-ink">Kontribusi</strong>
              {contribution}
            </p>
          </div>
          <div className="mt-auto">
            <Chips items={technologies} label={`Teknologi ${name}`} />
          </div>
          {link && <ProjectLink link={link} />}
        </div>
      </div>
    </article>
  );
}
