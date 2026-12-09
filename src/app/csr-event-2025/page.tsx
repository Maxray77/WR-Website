import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calendar,
  FileText,
  Film,
  HeartHandshake,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { CONTACT } from "@/lib/constants";
import {
  CSR_EVENT,
  CSR_EVENT_PHOTOS,
  CSR_EVENT_VIDEOS,
} from "@/lib/csr-event-data";

const TITLE = `Wildlife Rescue at a CSR Exhibition, ${CSR_EVENT.city} | ${CSR_EVENT.month}`;
const DESCRIPTION = `Wildlife Rescue took a booth at a corporate social responsibility exhibition in ${CSR_EVENT.city} in ${CSR_EVENT.month}, meeting CSR teams and sharing our raptor rescue work and the story behind All That Breathes.`;

// The first photo is featured in "What Visitors Saw"; the gallery shows the rest.
// Gallery uses 3 columns when the count divides by 3, otherwise a 2-column grid,
// so no row is left with a lone photo.
const GALLERY_PHOTOS = CSR_EVENT_PHOTOS.slice(1);

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/csr-event-2025" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    images: ["/csr-event-2025/booth-front.jpg"],
  },
};

const ON_SHOW = [
  {
    icon: HeartHandshake,
    title: "Our patients",
    text: "Large-format portraits of the birds we treat (Black Kites, owls and eagles) and photo panels from the clinic and aviaries.",
  },
  {
    icon: Film,
    title: "All That Breathes",
    text: "The documentary about our work, nominated for the Academy Award for Best Documentary Feature, with its festival laurels and footage on screen.",
  },
  {
    icon: FileText,
    title: "Our brochure",
    text: "Printed copies of our brochure for CSR teams to take back to their companies.",
  },
] as const;

export default function CsrEvent2025Page() {
  const reg = CONTACT.registrations;
  const meta = [
    { icon: Calendar, label: "When", value: CSR_EVENT.dates ?? CSR_EVENT.month },
    {
      icon: MapPin,
      label: "Where",
      value: CSR_EVENT.venue ? `${CSR_EVENT.venue}, ${CSR_EVENT.city}` : CSR_EVENT.city,
    },
    { icon: Building2, label: "Event", value: CSR_EVENT.name ?? "CSR Exhibition" },
  ];

  return (
    <>
      {/* ─── Hero ─── */}
      <section className="relative bg-gradient-to-br from-charcoal via-gray-900 to-teal-dark py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <Image
            src="/csr-event-2025/booth-front.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-charcoal/80 via-charcoal/70 to-teal-dark/70" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber/20 border border-amber/40 rounded-full mb-6">
            <HeartHandshake size={14} className="text-amber" />
            <span className="text-xs font-bold uppercase tracking-widest text-amber">
              CSR Partnerships
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white font-[family-name:var(--font-poppins)] leading-tight">
            Wildlife Rescue at a{" "}
            <span className="text-amber">CSR Exhibition</span>
          </h1>

          <p className="mt-6 text-lg lg:text-xl text-white/85 max-w-3xl mx-auto leading-relaxed">
            In {CSR_EVENT.month} we set up a booth at a corporate social
            responsibility exhibition in {CSR_EVENT.city}. We met company CSR
            teams and showed them the birds we treat and how we treat them.
          </p>

          <div className="mt-10 grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {meta.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="bg-white/10 backdrop-blur rounded-xl border border-white/15 p-4"
              >
                <Icon size={18} className="text-amber mx-auto mb-2" />
                <p className="text-xs uppercase tracking-wider text-white/60 font-bold">
                  {label}
                </p>
                <p className="text-sm text-white mt-1 font-semibold">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured photo ─── */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <div className="relative aspect-[3/2] rounded-2xl overflow-hidden shadow-xl bg-charcoal">
            <Image
              src={CSR_EVENT_PHOTOS[0].src}
              alt={CSR_EVENT_PHOTOS[0].alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-charcoal font-[family-name:var(--font-poppins)]">
              What Visitors Saw
            </h2>
            <p className="mt-3 text-slate leading-relaxed">
              The booth brought the clinic to the exhibition floor.
            </p>
            <ul className="mt-6 space-y-5">
              {ON_SHOW.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-teal-light flex items-center justify-center">
                    <Icon size={18} className="text-teal" />
                  </div>
                  <div>
                    <h3 className="font-bold text-charcoal">{title}</h3>
                    <p className="text-sm text-slate leading-relaxed mt-1">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─── Gallery ─── */}
      <section className="py-16 lg:py-24 bg-offwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Scenes from the Booth"
            subtitle={`${CSR_EVENT.city}, ${CSR_EVENT.month}.`}
          />
          <div
            className={`mt-10 grid sm:grid-cols-2 gap-4 ${
              GALLERY_PHOTOS.length % 3 === 0 ? "lg:grid-cols-3" : "max-w-5xl mx-auto"
            }`}
          >
            {GALLERY_PHOTOS.map((photo) => (
              <figure
                key={photo.src}
                className="group rounded-xl overflow-hidden bg-white border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="relative aspect-[3/2]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
                <figcaption className="p-4 text-xs text-slate leading-relaxed bg-white">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Videos (renders once any are added) ─── */}
      {CSR_EVENT_VIDEOS.length > 0 && (
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading title="Videos from the Event" />
            <div className="mt-10 grid md:grid-cols-2 gap-6">
              {CSR_EVENT_VIDEOS.map((video) => (
                <figure
                  key={video.src}
                  className="rounded-xl overflow-hidden border border-gray-100 bg-white"
                >
                  <video
                    src={video.src}
                    poster={video.poster}
                    controls
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full aspect-video bg-charcoal"
                  />
                  <figcaption className="p-4 text-xs text-slate leading-relaxed">
                    {video.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── Partner with us ─── */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Partner With Us on CSR"
            subtitle="Wildlife Rescue is registered to receive CSR funds from Indian companies."
          />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "MCA CSR-1", value: reg.csr1 },
              { label: "80(G)", value: reg.section80G },
              { label: "12A", value: reg.section12A },
              { label: "FCRA", value: reg.fcra },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="bg-offwhite rounded-xl border border-gray-100 p-5 text-center"
              >
                <ShieldCheck size={20} className="text-teal mx-auto mb-2" />
                <p className="text-xs font-bold uppercase tracking-wider text-amber">
                  {label}
                </p>
                <p className="mt-1 text-sm font-semibold text-charcoal break-all">
                  {value}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              href="/csr"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal text-white font-bold rounded-full hover:bg-teal-dark transition-colors"
            >
              CSR Partnership Kit <ArrowRight size={16} />
            </Link>
            <Link
              href="/annual-reports"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-light text-teal-dark font-bold rounded-full hover:bg-teal hover:text-white transition-colors"
            >
              Annual Reports <ArrowRight size={16} />
            </Link>
            <Link
              href="/financials"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-light text-teal-dark font-bold rounded-full hover:bg-teal hover:text-white transition-colors"
            >
              Financial Transparency <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-16 lg:py-20 bg-gradient-to-r from-teal-dark to-teal text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white font-[family-name:var(--font-poppins)]">
            Missed Us at the Booth?
          </h2>
          <p className="mt-3 text-white/80">
            See our CSR partnership kit, download our brochure, or get in
            touch to talk about a CSR partnership.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="/wr-brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber hover:bg-amber-light text-charcoal font-bold rounded-full transition-colors shadow-md"
            >
              <FileText size={18} />
              CSR Brochure (PDF)
            </a>
            <Link
              href="/csr"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full transition-colors border border-white/20"
            >
              CSR Partnership Kit
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full transition-colors border border-white/20"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
