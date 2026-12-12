import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { CopyEmailButton } from "@/components/copy-email-button";
import { Section } from "@/components/section";
import { profile } from "@/data/profile";

const socialLinks = [
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon },
  { label: "GitHub", href: profile.github, Icon: GitHubIcon },
];

export function Contact() {
  return (
    <Section id="kontak" title="Kontak">
      <div data-reveal className="card card-solid p-6 pb-3 sm:p-10 sm:pb-6">
        <p className="text-xl font-extrabold tracking-tight break-all sm:text-3xl lg:text-4xl">{profile.email}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="button button-on-solid">
            <Mail className="size-5" aria-hidden="true" />
            Kirim email
          </a>
          <CopyEmailButton email={profile.email} />
          {socialLinks.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener" className="button button-ghost-on-solid">
              <Icon />
              {label}
              <span className="sr-only">(tab baru)</span>
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}
