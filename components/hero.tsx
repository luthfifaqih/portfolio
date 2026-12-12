import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { Chips } from "@/components/chips";
import { CvButton } from "@/components/cv-button";
import { QuickSummary } from "@/components/quick-summary";
import { highlights, mainSkills, profile, projects } from "@/data/profile";
import { asset } from "@/lib/site";

const [topProject] = projects;

function IntroCard() {
  return (
    <div className="card flex flex-col justify-center p-6 sm:p-8 md:col-span-2 lg:col-span-6">
      <h1 className="text-[2.5rem] leading-[1.05] font-extrabold tracking-tight sm:text-5xl xl:text-6xl">
        {profile.name}
      </h1>
      <p className="mt-2 text-xl font-bold text-accent sm:text-2xl">{profile.role}</p>
      {/* Di ponsel, tombol didahulukan dari ringkasan agar langsung terlihat. */}
      <p className="mt-4 text-soft max-md:order-last max-md:mt-6">{profile.summary}</p>
      <div className="mt-6 flex flex-wrap gap-2 sm:gap-2.5">
        <CvButton className="max-sm:flex-1 max-sm:px-3" />
        <a href="#kontak" className="button button-outline max-sm:flex-1 max-sm:px-3">
          Hubungi Saya
        </a>
        <QuickSummary />
      </div>
    </div>
  );
}

function PhotoCard() {
  const { src, width, height, alt } = profile.photo;

  return (
    <div className="card relative overflow-hidden lg:col-span-3">
      <Image
        src={asset(src)}
        width={width}
        height={height}
        alt={alt}
        loading="eager"
        fetchPriority="high"
        className="w-full object-cover object-[50%_15%] max-md:aspect-[5/4] md:absolute md:inset-0 md:h-full"
      />
    </div>
  );
}

function HighlightCards() {
  return (
    <ul className="grid gap-4 lg:col-span-3">
      {highlights.map(({ value, label }) => (
        <li
          key={value}
          className="card card-lift flex items-center gap-4 px-6 py-5 lg:flex-col lg:items-start lg:justify-center lg:gap-1.5"
        >
          <strong className="min-w-14 text-4xl leading-none font-extrabold tracking-tight text-accent xl:text-5xl">
            {value}
          </strong>
          <span className="leading-snug font-medium">{label}</span>
        </li>
      ))}
    </ul>
  );
}

function TopProjectCard() {
  const { name, subtitle, role, purpose, link } = topProject;

  return (
    <article className="card card-solid card-lift relative overflow-hidden p-6 pb-16 sm:p-8 sm:pb-16 md:col-span-2 lg:col-span-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">{name}</h2>
          <p className="mt-1 font-semibold">{subtitle}</p>
          <p className="mt-3 max-w-xl">{purpose}</p>
          <p className="mt-2 font-semibold">{role}</p>
        </div>
        {link && (
          <a href={link.href} target="_blank" rel="noopener" className="button button-on-solid self-start">
            {link.label}
            <ExternalLink className="size-4" aria-hidden="true" />
            <span className="sr-only">(tab baru)</span>
          </a>
        )}
      </div>
      <div aria-hidden="true" className="scale-marks absolute inset-x-0 bottom-0 h-9 -scale-y-100" />
    </article>
  );
}

function MainSkillsCard() {
  return (
    <div className="card card-lift p-6 sm:p-8 md:col-span-2 lg:col-span-4">
      <h2 className="mb-4 text-xl font-bold tracking-tight">Keahlian utama</h2>
      <Chips items={mainSkills} size="lg" />
    </div>
  );
}

export function Hero() {
  return (
    <section id="tentang" aria-label="Tentang" className="grid gap-4 pt-4 md:grid-cols-2 lg:grid-cols-12 lg:pt-6">
      <IntroCard />
      <PhotoCard />
      <HighlightCards />
      <TopProjectCard />
      <MainSkillsCard />
    </section>
  );
}
