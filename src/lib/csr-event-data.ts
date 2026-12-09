// Wildlife Rescue's booth at a CSR exhibition in New Delhi, December 2025.
// Drives /csr-event-2025. To add media: drop the file in public/csr-event-2025/
// and append an entry below. Videos must be compressed first (see the
// ffmpeg recipe in CLAUDE.md); that folder is excluded from function tracing
// in next.config.ts.
//
// TODO(user): the event's official name, venue and exact dates have not been
// supplied yet. Fill CSR_EVENT.name / venue / dates when known; the page
// only shows them when they are set.

export interface CsrEventPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface CsrEventVideo {
  src: string;
  caption: string;
  poster?: string;
}

export const CSR_EVENT: {
  name?: string;
  venue?: string;
  dates?: string;
  month: string;
  city: string;
} = {
  month: "December 2025",
  city: "New Delhi",
};

export const CSR_EVENT_PHOTOS: CsrEventPhoto[] = [
  {
    src: "/csr-event-2025/booth-front.jpg",
    alt: "The Wildlife Rescue booth: raptor photo panels, the All That Breathes poster, festival laurels and a screen showing a Black Kite",
    caption:
      "The booth: patient portraits and clinic photos on every wall, the All That Breathes poster at the centre and footage of our birds on screen.",
  },
  {
    src: "/csr-event-2025/booth-corridor.jpg",
    alt: "The exhibition hall corridor with the Wildlife Rescue booth beside other nonprofit booths",
    caption:
      "The exhibition hall, with Wildlife Rescue among the nonprofits presenting to corporate CSR teams.",
  },
  {
    src: "/csr-event-2025/visitors-01.jpg",
    alt: "A member of the Wildlife Rescue team talking with visitors in front of a Black Kite and owl photo panel",
    caption:
      "Explaining our work to visitors, from manja injuries to how a bird gets back into the sky.",
  },
  {
    src: "/csr-event-2025/visitors-02.jpg",
    alt: "Visitors at the Wildlife Rescue booth beside the clinic photo panels and brochures",
    caption:
      "Conversations at the booth, next to the clinic panels and our brochures.",
  },
  {
    src: "/csr-event-2025/team.jpg",
    alt: "Five members of the Wildlife Rescue team standing at the booth",
    caption: "The Wildlife Rescue team at the booth.",
  },
];

export const CSR_EVENT_VIDEOS: CsrEventVideo[] = [];
