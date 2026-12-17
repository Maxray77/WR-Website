import { CONTACT } from "@/lib/constants";

/**
 * Candid Seal of Transparency for our US fiscal sponsor, R3, linking to its
 * Candid profile. Plain <img> on purpose: the widget URL redirects to the
 * current seal, so it must load straight from Candid (not via next/image,
 * which would also cost Image Optimization transformations).
 */
export default function CandidSeal({
  size = 88,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const { candid } = CONTACT.usFiscalSponsor;
  const label = `Candid ${candid.sealLevel} Seal of Transparency ${candid.sealYear} — Raptor Rescue and Research Inc.`;
  return (
    <a
      href={candid.profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}. View the profile on Candid`}
      className={`inline-block shrink-0 transition-opacity hover:opacity-85 ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={candid.sealWidget}
        alt={label}
        width={size}
        height={size}
        loading="lazy"
        className="block"
      />
    </a>
  );
}
