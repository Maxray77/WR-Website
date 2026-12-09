/**
 * Education & Outreach page data.
 *
 * Powers /education-outreach. Wildlife Rescue ran the same bilingual
 * (English/Hindi) curriculum at seven Delhi schools between June and
 * September 2026, then at Chintan's learning centre for underprivileged
 * children in October — presentation, then a drawing contest.
 *
 * MEDIA RULES, applied to every session and not to be relaxed:
 *  - Faces are blurred in all photographs. See scripts/prep-school-media.py.
 *  - No child is named anywhere: the NAME / CLASS / ROLL NO. block is redacted
 *    on every drawing, and captions credit placings only.
 * Add a new school by dropping an entry into EDU_SESSIONS, newest first.
 */

export type EduImage = {
  src: string;
  alt: string;
  /** CSS object-position for the 4:3 tile, for portrait photos. */
  position?: string;
};

export type EduSession = {
  slug: string;
  /** Name of the school or centre. */
  school: string;
  /** "school" (default) or a community session outside a school. */
  kind?: "school" | "community";
  /** Short context line shown under the name, e.g. the host organisation. */
  setting?: string;
  /** Display date, e.g. "7 September 2026". */
  date: string;
  dateISO: string;
  /** Photos from the session. Empty until the media has been prepared. */
  photos: EduImage[];
  /** Contest drawings, winners first where placings were awarded. */
  drawings: EduImage[];
  /** True when the drawings carry no First/Second/Third placings. */
  unranked?: boolean;
};

/** Every school visited, newest first. */
export const EDU_SESSIONS: EduSession[] = [
  {
    slug: "chintan",
    school: "Chintan Learning Centre",
    kind: "community",
    setting: "Nizamuddin · a session with Chintan, a Delhi NGO working with underprivileged children",
    date: "7 October 2026",
    dateISO: "2026-10-07",
    photos: [
      { src: "/education/chintan/chintan-01.jpg", position: "center 25%", alt: "A Wildlife Rescue educator presenting a slide titled “Villain #1: The Invisible Blade” about manja to children at Chintan's learning centre" },
      { src: "/education/chintan/chintan-02.jpg", alt: "Children seated on the floor of Chintan's learning centre watching a bilingual slide on manja kite string" },
    ],
    drawings: [
      { src: "/education/chintan/chintan-drawing-01.jpg", alt: "First-place drawing split into Good Things and Bad Things: a cage trap instead of a glue mat, and no kite flying because it harms animals and birds" },
      { src: "/education/chintan/chintan-drawing-02.jpg", alt: "Second-place drawing: avoid flying kites because manja cuts birds' wings, avoid rat poison, avoid glue traps" },
      { src: "/education/chintan/chintan-drawing-03.jpg", alt: "Third-place drawing: a kite and a spool of manja crossed out beside a tree with a nest and birds in the sky" },
      { src: "/education/chintan/chintan-drawing-04.jpg", alt: "A child's drawing of two boys flying kites with birds caught in the string, captioned in Hindi “This bird got caught on the kite!”" },
    ],
  },
  {
    slug: "navjyoti",
    school: "Nav Jyoti Model School",
    date: "7 September 2026",
    dateISO: "2026-09-07",
    photos: [
      { src: "/education/navjyoti/navjyoti-01.jpg", alt: "Children watching a bilingual slide comparing what crows do for a city, at a Wildlife Rescue session" },
      { src: "/education/navjyoti/navjyoti-02.jpg", alt: "Students looking up at a slide identifying the myna during a Wildlife Rescue class" },
      { src: "/education/navjyoti/navjyoti-03.jpg", alt: "A class watching a photograph of an injured bird under treatment at the Wildlife Rescue clinic" },
    ],
    drawings: [
      { src: "/education/navjyoti/navjyoti-drawing-01.jpg", alt: "First-place drawing: a boy flying a kite beside a bird, captioned “Bird is no safe, please safe bird”" },
      { src: "/education/navjyoti/navjyoti-drawing-02.jpg", alt: "A child's contest drawing about keeping birds safe from kite string" },
      { src: "/education/navjyoti/navjyoti-drawing-03.jpg", alt: "A child's contest drawing from the Wildlife Rescue session" },
    ],
  },
  {
    slug: "sabrang",
    school: "Sabrang Public School",
    date: "5 September 2026",
    dateISO: "2026-09-05",
    photos: [
      { src: "/education/sabrang/sabrang-01.jpg", alt: "Students watching a photograph of a bird being treated at the Wildlife Rescue clinic" },
      { src: "/education/sabrang/sabrang-02.jpg", alt: "A class facing the Wildlife Rescue helpline number on screen: 9810029698" },
      { src: "/education/sabrang/sabrang-03.jpg", alt: "Students drawing at their desks during the Wildlife Rescue contest" },
    ],
    drawings: [
      { src: "/education/sabrang/sabrang-drawing-01.jpg", alt: "First-place drawing: a four-panel strip showing a bird cut by kite string, carried to a building marked Wildlife Rescue, with the helpline number" },
      { src: "/education/sabrang/sabrang-drawing-02.jpg", alt: "Second-place drawing: rat poison crossed out beside a cage trap ticked, showing a lizard and snake also killed by the poison" },
      { src: "/education/sabrang/sabrang-drawing-03.jpg", alt: "Third-place drawing: a bird captioned “king of the nature”, with warnings against kite thread and glue traps" },
    ],
  },
  {
    slug: "rama",
    school: "Rama Public Sr. Sec. School",
    date: "1 September 2026",
    dateISO: "2026-09-01",
    photos: [
      { src: "/education/rama/rama-01.jpg", alt: "Children in Rama Public School uniforms seated on the floor of the computer lab, facing a Wildlife Rescue educator at the front" },
    ],
    drawings: [
      { src: "/education/rama/rama-drawing-01.jpg", alt: "First-place drawing headed “Save Animals”: a bird tangled in kite string on a tree branch, with “Please save snakes” and a glue trap marked “Not paste sticky pad”" },
      { src: "/education/rama/rama-drawing-02.jpg", alt: "Second-place drawing headed “Save Animal Save Earth”, with “Don't fly kite”, “Don't use glue drops” and “Never disturb a bird home”" },
      { src: "/education/rama/rama-drawing-03.jpg", alt: "Third-place drawing: a kite crossed out above city buildings, with a potted plant ticked" },
    ],
  },
  {
    slug: "convent-modern-education",
    school: "Convent of Modern Education",
    date: "5 August 2026",
    dateISO: "2026-08-05",
    photos: [
      { src: "/education/convent/convent-01.jpg", alt: "A class watching the bilingual Wildlife Rescue slide explaining that manja kite string made of glass or nylon is dangerous to birds" },
      { src: "/education/convent/convent-02.jpg", alt: "Students facing module 3 of the Wildlife Rescue lesson: “Sticky Danger: Glue Trap — a dangerous trap for everyone”" },
    ],
    drawings: [
      { src: "/education/convent/convent-drawing-01.jpg", alt: "A child's drawing of a boy flying a kite, captioned “Please don't fly kite”, beside a glue trap" },
      { src: "/education/convent/convent-drawing-02.jpg", alt: "A child's drawing: “Please don't fly kite”, “Don't use rat poison, use mouse trap” and “Don't use glue trap”" },
      { src: "/education/convent/convent-drawing-03.jpg", alt: "A child's drawing of kite string over a building with drops of blood falling, beside a cage-style mouse trap" },
      { src: "/education/convent/convent-drawing-04.jpg", alt: "A child's drawing headed “Wildlife Rescue”: a glue trap and a kite crossed out, a cage trap ticked" },
    ],
    unranked: true,
  },
  {
    slug: "abc-modern",
    school: "ABC Modern School",
    date: "28 July 2026",
    dateISO: "2026-07-28",
    photos: [
      { src: "/education/abc/abc-01.jpg", alt: "Students at ABC Modern School watching the bilingual Wildlife Rescue slide “What is glue trap? A trap that catches rats and insects”" },
    ],
    drawings: [
      { src: "/education/abc/abc-drawing-01.jpg", alt: "First-place pencil drawing of a bird in flight" },
      { src: "/education/abc/abc-drawing-02.jpg", alt: "Second-place drawing of a curled-up cat in orange crayon" },
      { src: "/education/abc/abc-drawing-03.jpg", alt: "Third-place drawing of a house, a tree and a river beneath brown mountains, with birds in the sky" },
    ],
  },
  {
    slug: "giggling-toddlers",
    school: "Giggling Toddler's School",
    date: "21 July and 3 August 2026",
    dateISO: "2026-07-21",
    photos: [
      { src: "/education/giggling-toddlers/gt-01.jpg", alt: "Students at Giggling Toddler's School watching the Wildlife Rescue slide on manja: kite strings made of glass or nylon are dangerous to birds" },
    ],
    drawings: [
      { src: "/education/giggling-toddlers/gt-drawing-01.jpg", alt: "First-place drawing of a yellow bird perched on a branch" },
      { src: "/education/giggling-toddlers/gt-drawing-02.jpg", alt: "Second-place drawing of a yellow bird on a flowering branch beneath blue clouds" },
      { src: "/education/giggling-toddlers/gt-drawing-03.jpg", alt: "Third-place drawing of a yellow bird with grey wings on a branch" },
    ],
  },
  {
    slug: "infinity",
    school: "Infinity Learning Centre",
    date: "20 June 2026",
    dateISO: "2026-06-20",
    photos: [
      { src: "/education/event-02.jpg", alt: "Students learning about Delhi's birds and urban wildlife at the Wildlife Rescue session" },
      { src: "/education/event-05.jpg", alt: "A student at the Wildlife Rescue awareness session at Infinity Learning Centre" },
      { src: "/education/event-07.jpg", alt: "Interactive learning during the Wildlife Rescue school outreach session" },
      { src: "/education/event-08.jpg", alt: "Students taking part in the Wildlife Rescue environment and wildlife class" },
      { src: "/education/event-09.jpg", alt: "Gift distribution to children following the Wildlife Rescue drawing contest" },
      { src: "/education/event-10.jpg", alt: "Children with their gifts at the Wildlife Rescue education and outreach event" },
    ],
    drawings: [
      { src: "/education/drawing-01.jpg", alt: "A child's drawing about wildlife and the environment from the Wildlife Rescue contest" },
      { src: "/education/drawing-02.jpg", alt: "A student's artwork on birds and urban ecology from the awareness session" },
      { src: "/education/drawing-03.jpg", alt: "A child's drawing on the dangers of manja kite string to birds" },
      { src: "/education/drawing-04.jpg", alt: "A student's drawing about protecting Delhi's wildlife" },
      { src: "/education/drawing-05.jpg", alt: "A child's artwork about the environment and nature" },
      { src: "/education/drawing-06.jpg", alt: "A student's drawing of birds and wildlife from the Wildlife Rescue contest" },
      { src: "/education/drawing-07.jpg", alt: "A child's drawing about kite-flying safety and birds" },
      { src: "/education/drawing-08.jpg", alt: "A student's artwork on urban ecology and sharing the city with wildlife" },
      { src: "/education/drawing-09.jpg", alt: "A child's drawing about wildlife conservation" },
      { src: "/education/drawing-10.jpg", alt: "A student's drawing about the environment, wildlife, and kite safety" },
    ],
  },
];

/** Headline figures, derived so they cannot drift from the data. */
export const EDU_TOTALS = {
  schools: EDU_SESSIONS.filter((s) => (s.kind ?? "school") === "school").length,
  community: EDU_SESSIONS.filter((s) => s.kind === "community").length,
  firstDate: "June 2026",
  latestDate: "October 2026",
};

/** The session the page leads with. */
export const LATEST_SESSION = EDU_SESSIONS[0];
