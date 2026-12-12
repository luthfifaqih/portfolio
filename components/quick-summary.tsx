"use client";

import { Timer, X } from "lucide-react";
import { useRef } from "react";
import { Chips } from "@/components/chips";
import { CvButton } from "@/components/cv-button";
import { education, experiences, mainSkills, profile, projects } from "@/data/profile";

const liveProjects = projects.filter((project) => project.link?.kind === "live");
const recentExperiences = experiences.slice(0, 2);

function SummaryRow({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-line py-3.5 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
      <dt className="font-semibold">{title}</dt>
      <dd className="text-soft">{children}</dd>
    </div>
  );
}

/**
 * Memakai <dialog> bawaan browser: Esc, kurungan fokus, dan pengembalian
 * fokus ke tombol pembuka ditangani oleh showModal().
 */
export function QuickSummary() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="button button-outline max-sm:w-full noscript:hidden"
      >
        <Timer className="size-5 shrink-0" aria-hidden="true" />
        Ringkasan 30 detik
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="judul-ringkasan"
        // Isi dibungkus <div>, jadi target berupa dialog berarti klik di luar panel.
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="summary-dialog"
      >
        <div className="p-5 sm:p-7">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <h2 id="judul-ringkasan" className="text-2xl font-extrabold tracking-tight">
                Ringkasan 30 detik
              </h2>
              <p className="text-soft">{profile.name}</p>
            </div>
            <button
              type="button"
              aria-label="Tutup ringkasan"
              onClick={close}
              className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-xl text-soft hover:bg-accent-soft hover:text-accent"
            >
              <X aria-hidden="true" />
            </button>
          </div>

          <dl>
            <SummaryRow title="Posisi">{profile.role}</SummaryRow>
            <SummaryRow title="Keahlian utama">
              <Chips items={mainSkills} />
            </SummaryRow>
            <SummaryRow title="Pengalaman">
              <ul className="space-y-2">
                {recentExperiences.map(({ role, place, period }) => (
                  <li key={role}>
                    <span className="font-medium text-ink">{role}</span>
                    <br />
                    {place}, {period}
                  </li>
                ))}
              </ul>
            </SummaryRow>
            <SummaryRow title="Aplikasi live">
              <ul className="space-y-1">
                {liveProjects.map(({ name, subtitle, link }) => (
                  <li key={name}>
                    <a
                      href={link?.href}
                      target="_blank"
                      rel="noopener"
                      className="font-medium text-accent underline underline-offset-4"
                    >
                      {name}
                      <span className="sr-only"> (tab baru)</span>
                    </a>
                    {` – ${subtitle}`}
                  </li>
                ))}
              </ul>
            </SummaryRow>
            <SummaryRow title="Pendidikan">
              {education.degree}, {education.school}, {education.gpa}
            </SummaryRow>
            <SummaryRow title="Email">
              <a href={`mailto:${profile.email}`} className="break-all text-accent underline underline-offset-4">
                {profile.email}
              </a>
            </SummaryRow>
          </dl>

          <CvButton className="mt-2 w-full" />
        </div>
      </dialog>
    </>
  );
}
