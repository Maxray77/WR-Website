# Website Placeholders — Catalogue & To-Do

**Audited:** 9 December 2026, against `main` at `22255d5`.
**How:** every placeholder, "coming soon" and dummy element in `src/` was checked against the data that feeds it, so this list only contains things a visitor can actually see on the live site today.

Tick items off here as they are done, and update the counts in the summary.

---

## Summary

| Type | Count | Who unblocks it |
|---|---|---|
| A. Missing photos (grey "Photo Placeholder" boxes) | 19 spots on 4 pages | You — send photos |
| B. Dead or fake elements (look clickable / real, but aren't) | 0 left (B1–B3 fixed 2026-12-09; B4 optional) | — |
| C. "Coming soon" text on live pages | 2 | Code tweak, or you supply content |
| D. Facts that need confirming | 5 | You / Nadeem / Saud decide |
| E. Built but hidden, waiting on a decision | 2 | You / Saud decide |

---

## A. Missing photos

Each item below shows a grey box with "Photo Placeholder" / "Photo coming soon" instead of a picture.

### A1. `/conditions` — 4 condition cards with no photos
The listing card shows two empty camera boxes; the detail page shows no hero photo.

| Condition | Page | Needs |
|---|---|---|
| Cut Wounds & Lacerations (manja) | `/conditions/cut-wounds` | 2+ photos of a manja wound / wing repair |
| Fractures | `/conditions/fractures` | 2+ photos (X-ray, splinted wing) |
| Orphaned & Fallen Chicks | `/conditions/orphans` | 2+ photos of chicks in care |
| Other Conditions | `/conditions/other-conditions` | 2+ photos |

Data: `src/lib/conditions-data.ts` (`image`, `images`). Files go in `public/conditions/`.

### A2. `/conditions/*` — 6 "Real Case Study" boxes with no photo
Every condition page has a case-study card. Only Methane Burns has a photo.

| Page | Case study bird |
|---|---|
| `/conditions/cut-wounds` | Kiran, Black Kite |
| `/conditions/fractures` | Sultan, Egyptian Vulture (see D1) |
| `/conditions/orphans` | Noor, Barn Owl |
| `/conditions/avian-pox` | Guddu, juvenile Blue Rock Pigeon |
| `/conditions/septicemia` | Veera, Black Kite |
| `/conditions/other-conditions` | Bahadur, Crested Serpent Eagle |

Data: `caseStudy.image` in `src/lib/conditions-data.ts`.

### A3. `/special-cases` — 5 of 7 cases with no photo

| Case no. | Species |
|---|---|
| #36,891 | Barn Owl |
| #34,207 | Egyptian Vulture (Sultan — see D1) |
| #37,102 | Shikra |
| #33,845 | Crested Serpent Eagle |
| #36,234 | Indian Grey Hornbill |

Data: `images` in the `CASES` array, `src/app/special-cases/page.tsx`. Files go in `public/cases/`.

### A4. `/our-specialty` — 3 case-study cards say "Photo / Video Placeholder"
Cases #12674 (manja wing laceration), #12869 (compound wing fracture), #12879 (electrocution burns). All three cards have no image at all. Hard-coded in `src/app/our-specialty/page.tsx` (~line 236).

### A5. `/species/indian-grey-hornbill` — no photo
The only species out of 16 with no picture (listing card + detail hero). Data: `src/lib/species-data.ts`.

### A6. ✅ DONE 2026-12-09 — `/vultures` Egyptian Vulture uses a stock photo
Now uses WR's own `public/species/egyptian-vulture-hero.jpg`; the Wikimedia file was deleted.

All 9 vulture cards now have photos (the old "10 placeholders" note in CLAUDE.md is out of date), but they are Wikimedia Commons stock images. The Egyptian Vulture card should use one of your own — you have 12 in `public/species/egyptian-vulture-*.jpg` already, so this can be swapped without new photos if you pick one.

---

## B. Dead or fake elements

These look like working features but do nothing, or show something made up. **B1–B3 were fixed on 2026-12-09.**

### B1. ✅ DONE 2026-12-09 — `/gallery` — clicking a photo opens an empty box
The lightbox now shows the clicked photo full-size.

The lightbox shows "Full-size Photo Placeholder" instead of the photo you clicked. `src/app/gallery/GalleryClient.tsx` line ~155. About a 5-line fix.

### B2. ✅ DONE 2026-12-09 — `/videos` — 8 video cards that don't play
The whole "All Videos" grid (and its non-working category pills) was removed. None of the 8 had a verifiable video link: the NewsClick one duplicated the NewsClick interview already in "In Their Own Words", ThePrint only has an article link, and the four WR cards had no clip. **To bring any back:** send the real video URL (ThePrint, The Best of India, DW) or the clip, and it goes into "In Their Own Words" or a clip section.

The "Videos" grid at the bottom of the page has 8 cards with play buttons and durations, but no video and no link behind any of them:
- How Delhi Brothers Rescue Carnivorous Birds (ThePrint)
- Wildlife Rescue in Delhi — The Keepers (The Best of India)
- Oscars: 'All That Breathes' Vies for Best Documentary (DW)
- NC Hangout Ft. Wildlife Rescue Team (NewsClick)
- Black Kite Rescue During Monsoon Season
- Wing Repair Surgery — Our Novel Technique
- Release Day — 15 Raptors Return to the Sky
- A Day at Wildlife Rescue Center

Fix: link the four press videos to their real URLs (you supply, or I look them up), and either attach real clips to the four WR ones or remove them. (The working "Black Kite Rescue — Entangled" clip above is separate and fine.) `VIDEOS` in `src/app/videos/page.tsx`.

### B3. ✅ DONE 2026-12-09 — `/media` — Press Kit lists downloads that don't exist
Now four real links: Organisation Profile PDF (the CSR profile), dark logo PNG, light logo PNG, and "Hi-Res Photos & Footage" as an email request.

"Hi-Res Photos", "Logo & Branding" and "Fact Sheet" are listed under a download icon, but none is a link. Only the "email us" button works. Fix: make the three items real downloads (logo files and a fact sheet can be built from what's in the repo), or reword the box as "Email us for the press kit". `src/app/media/MediaClient.tsx` line ~816.

### B4. `/egyptian-vultures` — 9 video captions are stand-in wording
Written as placeholders when the flight videos were added (e.g. "An Egyptian Vulture in flight, up close."). Fine as they are; replace if you want your own words. `src/lib/egyptian-vulture-data.ts`.

---

## C. "Coming soon" text on live pages

| Page | Text | Option |
|---|---|---|
| `/treatments` | "More Treatments & Procedures… Check back for updates on diagnostics, fracture repair, physiotherapy, and flight reconditioning." | Add those treatments (needs photos/videos), or keep as is |
| `/csr-event-2025` | Event name, venue and exact dates not shown (page says "CSR Exhibition / New Delhi / December 2025"); video section hidden until videos are sent | You supply name, venue, dates, videos |

---

## D. Facts that need confirming

### D1. Sultan the Egyptian Vulture — three different stories
- Homepage "Rescue Stories" card: Sultan came in with **septicemia**.
- `/conditions/fractures` case study: Sultan was **hit by a vehicle on NH-44**, wing fracture, outcome **"In Care"**.
- `/special-cases` #34,207: Egyptian Vulture (Sultan) with a **vehicle-collision wing fracture**.

Which is true? The others need rewriting or renaming.

### D2. Named case studies and case numbers — are they real?
The condition case studies (Kiran, Noor, Guddu, Veera, Bahadur) and the `/our-specialty` cases (#12674, #12869, #12879) read like real records but have never been checked against the case registers. "Noor the Barn Owl" and "Kiran the Black Kite" were earlier removed from the homepage as placeholder stories. Confirm each one, or replace with real cases (the register has the details).

### D3. `/our-specialty` case #12879 describes monsoon electrocution
Electrocution was removed from `/vultures` as not one of your injury types. Check whether this case should stay.

### D4. "Kite-Flying Season" blog post body
Title was changed from the monsoon post, but the body still talks about monsoon electrocution. (Live blog is in Sanity — edit it there.)

### D5. 80(G) receipt wording (`src/lib/receipt-pdf.tsx`)
The disclaimer on emailed donation receipts is standard wording that the CA has not yet reviewed.

---

## E. Built but hidden, waiting on a decision

| What | Where | Waiting on |
|---|---|---|
| Release-rate section ("77.1% of Black Kites released") | `/annual-reports`, `src/components/intake/IntakeOutcomesSection.tsx` | Saud's review of the release figures |
| "Children reached" figure | `/education-outreach` | Nadeem's number |

---

## To-do list

### Can be done now (code only — say the word)
- [x] **B1** Fix the `/gallery` lightbox so it shows the photo
- [x] **B2** Link the 4 press videos on `/videos`; remove or replace the 4 dead WR cards
- [x] **B3** Turn the `/media` press kit into real downloads (logo pack + fact sheet), or reword it
- [x] **A6** Swap the `/vultures` Egyptian Vulture stock photo for one of your own (pick one of the 12)
- [x] **C** Remove "coming soon" wording from `/species` (if you'd rather not promise profiles)

### Needs photos from you (send as a zip)
- [ ] **A1** Conditions: cut wounds, fractures, orphans, other conditions — 2+ photos each (8+)
- [ ] **A2** Case-study photos for Kiran, Sultan, Noor, Guddu, Veera, Bahadur (6) — or new real cases
- [ ] **A3** Special cases: Barn Owl, Egyptian Vulture, Shikra, Crested Serpent Eagle, Hornbill (5)
- [ ] **A4** `/our-specialty` case studies (3)
- [ ] **A5** Indian Grey Hornbill (1)
- [ ] **C** CSR event videos

### Needs a decision or fact from you
- [ ] **D1** Which Sultan story is true?
- [ ] **D2** Are the named case studies and case numbers real? Replace any that aren't
- [ ] **D3** Keep or replace the electrocution case on `/our-specialty`
- [ ] **D4** Rewrite the Kite-Flying Season post body in Sanity
- [ ] **D5** CA review of the 80(G) receipt disclaimer
- [ ] **C** CSR event name, venue, dates
- [ ] **E** Saud: release rates OK to publish?
- [ ] **E** Nadeem: total children reached by the school programme
- [ ] **B4** Your own captions for the 9 Egyptian Vulture videos (optional)

### Not placeholders (checked and fine)
- Annual report archive: all 4 years have infographics.
- `/financials` spending breakdown: every year has full detail.
- `/annual-reports` species plates: every species shown has a plate.
- Team, homepage rescue stories, `/history` early-days photos: all have real photos and captions.
- Static blog fallback has 2 posts without images, but the live blog runs from Sanity, so visitors don't see them.
