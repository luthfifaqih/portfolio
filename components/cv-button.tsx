import { Download } from "lucide-react";
import { profile } from "@/data/profile";
import { asset } from "@/lib/site";

export function CvButton({ className = "" }: { className?: string }) {
  return (
    <a href={asset(profile.cv.src)} download={profile.cv.fileName} className={`button button-primary ${className}`}>
      <Download className="size-5 shrink-0" aria-hidden="true" />
      Unduh CV
    </a>
  );
}
