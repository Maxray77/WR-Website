import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Download,
  Mail,
  Phone,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import {
  CSR_ELIGIBILITY,
  CSR_EQUIPMENT,
  CSR_CONTACT,
  CSR_EV_STATS,
  CSR_FINANCE_NOTE,
  CSR_FINANCES,
  CSR_HEADLINE_STATS,
  CSR_INTAKE_YEARS,
  CSR_PATH,
  CSR_PROFILE_PDF,
  CSR_PROGRAMME,
  CSR_REGISTRATIONS,
  CSR_REPAIR_STAGES,
  CSR_SOURCES,
  CSR_SPECIES_MIX,
  CSR_TIMELINE,
} from "@/lib/csr-data";
import { CONTACT } from "@/lib/constants";

const TITLE = "CSR Partnerships | Wildlife Rescue";
const DESCRIPTION =
  "CSR partnership kit for companies: Wildlife Rescue's CSR-1, 12A, 80G and FCRA registrations, intake and audited finances, and a ₹69 lakh, 12-month bird rescue, treatment and awareness programme with four funding options.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/csr" },
  openGraph: { title: TITLE, description: DESCRIPTION, images: ["/csr-event-2025/booth-front.jpg"] },
};

const fmt = (n: number) => n.toLocaleString("en-IN");

function StatTile({ value, label, sub }: { value: string; label: string; sub: string }) {
  return (
    <div className="rounded-xl bg-white border border-gray-100 border-l-4 border-l-teal p-5">
      <p className="text-2xl sm:text-3xl font-bold text-charcoal font-[family-name:var(--font-poppins)]">
        {value}
      </p>
      <p className="mt-1 text-sm text-charcoal">{label}</p>
      <p className="text-xs text-slate">{sub}</p>
    </div>
  );
}

export default function CsrPage() {
  const maxIntake = Math.max(...CSR_INTAKE_YEARS.map((y) => y.birds));
  const maxFin = Math.max(...CSR_FINANCES.flatMap((f) => [f.income, f.expenditure]));

  return (
    <>
      {/* ─── Hero ─── */}
      <section className="bg-gradient-to-br from-teal-dark via-teal to-teal-dark text-white py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm font-semibold">
            <ShieldCheck size={16} className="text-amber-light" /> CSR partnership kit
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-poppins)] leading-tight">
            Delhi&apos;s dedicated hospital for birds of prey and wild birds
          </h1>
          <p className="mt-4 text-lg text-white/85 max-w-3xl">
            Wildlife Rescue, Wazirabad, Delhi. A registered charitable trust since 2010, eligible to
            receive CSR funds. Everything a CSR team needs to assess us is on this page and in the
            downloadable profile.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={CSR_PROFILE_PDF}
              download="Wildlife-Rescue-CSR-Profile.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber text-charcoal font-bold rounded-full hover:bg-amber-light transition-colors"
            >
              <Download size={18} /> Download CSR profile (PDF, 8 pages)
            </a>
            <a
              href={`mailto:${CSR_CONTACT.email}?subject=CSR%20partnership`}
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white/70 font-bold rounded-full hover:bg-white hover:text-teal-dark transition-colors"
            >
              <Mail size={18} /> Talk to us
            </a>
          </div>
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            {CSR_HEADLINE_STATS.map((s) => (
              <StatTile key={s.sub} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── Registrations ─── */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Registered and eligible to receive CSR funds" subtitle={CSR_ELIGIBILITY} />
          <dl className="rounded-2xl border border-gray-100 overflow-hidden divide-y divide-gray-100">
            {CSR_REGISTRATIONS.map((r) => (
              <div key={r.label} className="grid sm:grid-cols-[180px_1fr]">
                <dt className="bg-teal-light px-5 py-3 text-sm font-bold text-teal-dark">{r.label}</dt>
                <dd className="px-5 py-3 text-sm text-charcoal">{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ─── Story + timeline ─── */}
      <section className="py-16 lg:py-24 bg-offwhite">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal font-[family-name:var(--font-poppins)]">
              Three decades, from a rooftop in Old Delhi to a full avian hospital
            </h2>
            <p className="mt-5 text-slate leading-relaxed">
              In the early 1990s two brothers in Old Delhi, Mohammad Saud and Nadeem Shehzad, then
              still boys, started rescuing injured birds and carrying them to veterinary hospitals.
              When a hospital refused an injured Black Kite because it did not treat carnivorous
              birds, they resolved to care for such birds themselves. They began treating animals on
              their own in 2000, opened a rooftop facility in 2003, registered the trust in 2010 and
              moved to the Wazirabad clinic in 2013. Delhi has no municipal facility for wild birds.
            </p>
            <Link href="/history" className="mt-5 inline-flex items-center gap-1 text-teal font-semibold hover:text-teal-dark">
              Read our full history <ArrowRight size={16} />
            </Link>
          </div>
          <ol className="relative border-l-2 border-teal/30 ml-2 space-y-5">
            {CSR_TIMELINE.map((t) => (
              <li key={t.when} className="pl-6 relative">
                <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-teal" />
                <p className="text-sm font-bold text-teal-dark">{t.when}</p>
                <p className="text-sm text-charcoal">{t.what}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── Rescue to release ─── */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Every bird follows one path, from rescue to release" />
          <ol className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {CSR_PATH.map((p, i) => (
              <li key={p.step} className="rounded-xl bg-teal-light p-4">
                <p className="text-xs font-bold text-amber">{i + 1}</p>
                <p className="font-bold text-charcoal">{p.step}</p>
                <p className="text-xs text-slate mt-1">{p.detail}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 rounded-xl border border-teal/30 bg-offwhite px-5 py-3 text-sm text-charcoal">
            <strong>Prevention:</strong> manjha awareness sessions in Delhi schools, as per each
            school&apos;s academic schedule.{" "}
            <Link href="/education-outreach" className="text-teal font-semibold hover:text-teal-dark">
              See the programme
            </Link>
          </p>
          <p className="mt-6 flex gap-3 text-slate leading-relaxed">
            <Stethoscope size={20} className="text-teal shrink-0 mt-1" />
            <span>
              {CSR_EQUIPMENT}{" "}
              <Link href="/clinic" className="text-teal font-semibold hover:text-teal-dark">
                Tour the clinic
              </Link>
            </span>
          </p>
        </div>
      </section>

      {/* ─── Surgical research + Egyptian Vulture ─── */}
      <section className="py-16 lg:py-24 bg-offwhite">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Surgical research: a layered repair that lets a manjha-cut wing fly again" />
          <div className="space-y-4 text-slate leading-relaxed">
            <p>
              Wildlife Rescue&apos;s most important contribution to bird medicine is a surgical
              technique, developed by the co-founders over 15 years, for repairing the{" "}
              <strong className="text-charcoal">propatagium</strong>: the membrane along the leading
              edge of the wing that holds it rigid in flight. Cut wounds from manjha are the largest
              single cause of injury at the clinic. The thread slices through muscles, tendons, bones,
              nerves and skin, and unless the muscles and tendons beneath are rebuilt layer by layer,
              the wing heals closed and the bird never flies again.
            </p>
          </div>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CSR_REPAIR_STAGES.map((s) => (
              <div key={s.title} className="rounded-xl bg-white border border-gray-100 p-4">
                <p className="font-bold text-charcoal">{s.title}</p>
                <p className="text-sm text-slate mt-1">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 space-y-4 text-slate leading-relaxed">
            <p>
              The technique was presented at the NWRA Symposium in Los Angeles (2018) and Bellevue,
              Seattle (2025), and has been shared with wildlife centres in the United States. The
              research is carried out with Raptor Rescue and Research Inc. (R3), our US partner. Manjha
              injures birds across India, and in the West similar wounds from barbed wire and fishing
              line often end in the bird&apos;s death because they are rarely repaired surgically.{" "}
              <Link href="/nwra-2025" className="text-teal font-semibold hover:text-teal-dark">
                See the NWRA 2025 presentation
              </Link>
            </p>
            <p>
              <strong className="text-charcoal">Intramedullary pinning of fractures.</strong> When
              manjha or collisions break a wing bone, a stainless steel pin is set inside the hollow of
              the bone to hold the broken ends in line while they knit, planned and checked on the
              clinic&apos;s own digital X-ray, followed by weeks of laser physiotherapy and flight
              conditioning before release.
            </p>
          </div>

          <h3 className="mt-14 text-2xl font-bold text-charcoal font-[family-name:var(--font-poppins)]">
            Saving the Egyptian Vulture from extinction
          </h3>
          <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {CSR_EV_STATS.map((s) => (
              <StatTile key={s.label} {...s} />
            ))}
          </div>
          <p className="mt-5 text-slate leading-relaxed">
            We receive about eight Egyptian Vultures a year, most with manjha wounds to the wing: 35
            since 2020, and 20 between 2023 and 2025. With propatagium repair and intramedullary
            pinning, these birds recover, rebuild their strength in the flight aviaries and return to
            a breeding population where every adult counts.{" "}
            <Link href="/egyptian-vultures" className="text-teal font-semibold hover:text-teal-dark">
              More on our Egyptian Vultures
            </Link>
          </p>
        </div>
      </section>

      {/* ─── Intake ─── */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Intake rose 25% in three years, to 4,214 birds in 2025" />
          <div className="grid grid-cols-3 gap-4 items-end h-56 max-w-xl mx-auto">
            {CSR_INTAKE_YEARS.map((y) => (
              <div key={y.year} className="flex flex-col items-center justify-end h-full">
                <p className="text-sm font-bold text-charcoal mb-1">{fmt(y.birds)}</p>
                <div
                  className="w-full rounded-t-lg bg-teal"
                  style={{ height: `${(y.birds / maxIntake) * 75}%` }}
                />
                <p className="mt-2 text-sm font-bold text-charcoal">{y.year}</p>
                <p className="text-xs text-slate">{y.perDay} a day</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid lg:grid-cols-2 gap-10">
            <div>
              <h3 className="text-lg font-bold text-charcoal">
                Raptors and owls are 88.6% of the 11,282 birds received
              </h3>
              <p className="text-sm text-slate">Birds received by species, 2023–2025 combined</p>
              <table className="mt-4 w-full text-sm">
                <tbody className="divide-y divide-gray-100">
                  {CSR_SPECIES_MIX.map((s) => (
                    <tr key={s.name}>
                      <td className="py-2 text-charcoal">{s.name}</td>
                      <td className="py-2 text-right font-semibold text-charcoal">{fmt(s.count)}</td>
                      <td className="py-2 pl-3 text-right text-slate w-14">{s.pct}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <h3 className="text-lg font-bold text-charcoal">
                Residents&apos; share of intake rose from 19% to 23%
              </h3>
              <p className="text-sm text-slate">Who brings the birds, 2023 → 2025</p>
              <table className="mt-4 w-full text-sm">
                <tbody className="divide-y divide-gray-100">
                  {CSR_SOURCES.map((s) => (
                    <tr key={s.name}>
                      <td className="py-2 text-charcoal">{s.name}</td>
                      <td className="py-2 text-right font-semibold text-charcoal whitespace-nowrap">
                        {fmt(s.from)} → {fmt(s.to)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Finances ─── */}
      <section className="py-16 lg:py-24 bg-offwhite">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Income has more than tripled in five years, to ₹73.2 lakh"
            subtitle="Audited consolidated accounts, ₹ lakh. Income is almost entirely voluntary donations."
          />
          <div className="flex gap-4 text-xs text-slate justify-center mb-4">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-teal" /> Income</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-gray-300" /> Expenditure</span>
          </div>
          <div className="grid grid-cols-5 gap-3 sm:gap-6 items-end h-64">
            {CSR_FINANCES.map((f) => (
              <div key={f.fy} className="flex flex-col h-full justify-end">
                <div className="flex items-end gap-1 h-full">
                  {[
                    { v: f.income, c: "bg-teal", t: "text-charcoal font-bold" },
                    { v: f.expenditure, c: "bg-gray-300", t: "text-slate" },
                  ].map((b, i) => (
                    <div key={i} className="flex-1 flex flex-col justify-end h-full">
                      <p className={`text-[11px] sm:text-xs text-center ${b.t}`}>{b.v.toFixed(1)}</p>
                      <div className={`rounded-t ${b.c}`} style={{ height: `${(b.v / maxFin) * 80}%` }} />
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-xs sm:text-sm font-bold text-charcoal text-center">{f.fy}</p>
                <p className={`text-xs text-center font-semibold ${f.surplus < 0 ? "text-red-600" : "text-teal"}`}>
                  {f.surplus < 0 ? `−${Math.abs(f.surplus).toFixed(1)}` : `+${f.surplus.toFixed(1)}`}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate leading-relaxed">{CSR_FINANCE_NOTE}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/financials" className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal text-white font-bold rounded-full hover:bg-teal-dark transition-colors">
              Full financial statements <ArrowRight size={16} />
            </Link>
            <Link href="/annual-reports" className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-charcoal font-bold rounded-full hover:border-teal transition-colors">
              Annual reports <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Recognition ─── */}
      <section className="py-16 lg:py-24 bg-charcoal text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            light
            title="Recognition"
            subtitle="All That Breathes, directed by Shaunak Sen (HBO Documentary Films), is about our work and our founders."
          />
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { t: "Golden Eye", s: "Cannes 2022, Best Documentary" },
              { t: "Grand Jury Prize", s: "Sundance 2022, World Cinema Documentary" },
              { t: "Oscar nominee", s: "Academy Awards 2023, Best Documentary Feature" },
            ].map((a) => (
              <div key={a.t} className="rounded-xl bg-white/5 border border-white/10 p-5">
                <Award size={20} className="text-amber-light mb-2" />
                <p className="font-bold">{a.t}</p>
                <p className="text-sm text-white/70">{a.s}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-white/75 leading-relaxed">
            The film is the only one to win the top documentary prize at both Sundance and Cannes, with
            24 international awards including a Peabody. Our work has been covered in 140+ press,
            broadcast and academic items since 2008, including The New York Times, The Guardian, BBC
            World News, CNN, NPR and Science (AAAS). Awards to Wildlife Rescue: Cinema Eye Honors
            Unforgettables (2023), Sparrow Award by Wipro and Nature Forever Society (2014), FIAPO
            Special Award (2014), Limca Book of Records (2014).
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/all-that-breathes" className="text-amber-light hover:text-amber inline-flex items-center gap-1">
              About the film <ArrowRight size={14} />
            </Link>
            <Link href="/media" className="text-amber-light hover:text-amber inline-flex items-center gap-1">
              Press coverage <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Partnership opportunity ─── */}
      <section id="partner" className="py-16 lg:py-24 bg-white scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title={`Partnership opportunity: a ${CSR_PROGRAMME.total}, 12-month programme`}
            subtitle={`An indicative budget for our Bird Conservation, Rescue, Treatment and Awareness Programme: about ${CSR_PROGRAMME.perDay} a day, or ${CSR_PROGRAMME.perBird} for each bird.`}
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {CSR_PROGRAMME.outcomes.map((o) => (
              <StatTile key={o.label} {...o} />
            ))}
          </div>

          <table className="mt-10 w-full text-sm">
            <tbody className="divide-y divide-gray-100">
              {CSR_PROGRAMME.budget.map((b) => (
                <tr key={b.head}>
                  <td className="py-3 text-charcoal">
                    {b.head}
                    <div className="mt-1.5 h-1.5 rounded-full bg-teal-light">
                      <div className="h-1.5 rounded-full bg-teal" style={{ width: `${b.pct}%` }} />
                    </div>
                  </td>
                  <td className="py-3 pl-4 text-right font-semibold text-charcoal whitespace-nowrap">{b.amount}</td>
                  <td className="py-3 pl-3 text-right text-slate w-12">{b.pct}%</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            {CSR_PROGRAMME.options.map((o) => (
              <div key={o.id} className="rounded-xl border border-gray-200 border-l-4 border-l-amber p-5">
                <p className="text-xs text-slate">Option {o.id} · {o.share}</p>
                <p className="font-bold text-charcoal">{o.title}</p>
                <p className="mt-1 text-2xl font-bold text-teal-dark font-[family-name:var(--font-poppins)]">{o.amount}</p>
                <p className="text-sm text-slate">{o.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate leading-relaxed">{CSR_PROGRAMME.context}</p>

          <div className="mt-10 rounded-2xl bg-teal-light p-6 sm:p-8">
            <h3 className="text-xl font-bold text-charcoal">What partners receive</h3>
            <p className="mt-1 text-sm text-slate">
              These options are indicative and can be shaped around your priorities; any option can run
              for one year or as a multi-year commitment.
            </p>
            <ul className="mt-4 space-y-2">
              {CSR_PROGRAMME.partnersReceive.map((p) => (
                <li key={p} className="flex gap-2 text-sm text-charcoal">
                  <ShieldCheck size={18} className="text-teal shrink-0" /> {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─── Contact ─── */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-teal-dark to-teal text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-poppins)]">
            Request a formal proposal
          </h2>
          <p className="mt-4 text-white/85">
            If you are interested, we will submit a formal proposal with a detailed budget, work plan and
            monitoring framework. Contact {CSR_CONTACT.name}, {CSR_CONTACT.role}.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${CSR_CONTACT.email}?subject=CSR%20partnership`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber text-charcoal font-bold rounded-full hover:bg-amber-light transition-colors"
            >
              <Mail size={18} /> {CSR_CONTACT.email}
            </a>
            <a
              href={`tel:${CSR_CONTACT.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white/70 font-bold rounded-full hover:bg-white hover:text-teal-dark transition-colors"
            >
              <Phone size={18} /> {CSR_CONTACT.phone}
            </a>
            <a
              href={CSR_PROFILE_PDF}
              download="Wildlife-Rescue-CSR-Profile.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white/70 font-bold rounded-full hover:bg-white hover:text-teal-dark transition-colors"
            >
              <Download size={18} /> CSR profile (PDF)
            </a>
            <a
              href={CONTACT.benevity}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white/70 font-bold rounded-full hover:bg-white hover:text-teal-dark transition-colors"
            >
              <Building2 size={18} /> Benevity profile
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
