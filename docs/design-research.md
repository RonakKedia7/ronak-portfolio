# Design and profile research

Internal reference. Researched 29 Dec 2026. Nothing here is approved design yet.

## How this was studied

Real Chromium at 1440×900 and an iPhone 14 profile, driven by script: scrolled the full homepage on both, then tested hover, press, menu, accordion, page transition and reduced motion. Also read the page HTML, CSS and JS bundle. Pages covered: home, Work (scroll and grid), one project page (DEF), Services, Contact, 404, and the Awwwards entry.

Timings marked "code" come from the bundle. Timings marked "seen" come from screenshots and are approximate, because each capture adds delay.

### Not verified

- Testimonial arrows: clicked, but the page had scrolled past them, so the slide change was not seen.
- Testimonial video dialog, reel playback and sound: not opened.
- Services page cursor trail: present in the code, not seen running.
- A physics "company pills" piece: in the code and in the Awwwards imagery, not found live.
- The 404 duck: seen, not tested for drag or click.
- Physical phones, tablet widths, Safari and Firefox: not tested.

## Reference: what it is

- **Stack:** GSAP 3.15 (ScrollTrigger, SplitText), Lenis 1.3.26, three.js, Lottie, pjax, on a server-rendered site.
- **Awwwards:** Nominee, 21 Dec 2026. Tagged GSAP, WebGL, Parallax, Scrolling, Transitions, Sass.
- **Colour:** black, white, one lime. Lime is rationed, then floods the whole screen for the loader, page transitions and footer.
- **Type:** a custom condensed wordmark at full width, and one grotesque (TragicGrotesk) for everything else. At 1440px: headings 120px, line-height 0.87, tracking -0.045em; body 15px. Almost nothing in between, and that gap creates the drama.
- **Layout:** 12 columns, content offset one column, tiny fixed nav stacked top left, large empty areas, hairline rules.
- **Weight:** the rabbit model is only 20 KB. The JS bundle is 1.9 MB uncompressed and the reel video is 21 MB. We should be far lighter.

## Reference: interactions

| Interaction | Trigger | What happens | Timing | Adapt for Ronak |
| --- | --- | --- | --- | --- |
| Loader | Automatic | Lime screen, a hole opens, the rabbit pops out, blinks, ducks back; the hole grows to black and becomes the hero | About 6 s to hero (seen) | Same idea of loader becoming hero, with our own mark; 2 s at most, once per visit |
| Hero mascot | Pointer, press | Flat 3D rabbit; its eye follows the pointer and it squints and squashes when pressed | Press reads in about 0.2 s (seen) | A signature character that reacts to people |
| Wordmark | Scroll | Full-width name overlaps the mascot and drifts at a different speed, with slight lens distortion near the pointer | Scroll-linked | RONAK at full width; five letters allow much wider forms |
| Mascot dissolve | Scroll | Solid shape breaks into lime particles that become dust behind the next title | About 600 px of scroll (seen) | One signature hero exit; no second WebGL scene |
| Pinned title | Scroll | "Designers developing" holds centre, then moves left and gains "for other designers" plus a smiley | Scroll-linked | Positioning statement that completes itself |
| Text reveal | Enters view | Lines unblur and fade in, staggered | 0.8 s ease-in-out by default (code) | Default for body text |
| Smooth scroll | Scroll | Lenis with exponential ease-out; off on mobile | 1.8 s (code) | Use about 1.1 s; 1.8 s feels floaty |
| Studio marquee | Automatic, drag, scroll | Two huge rows in opposite directions with odd glyphs as separators | Continuous | Technology list only if it earns its place |
| Reel reveal | Scroll | Marquee is pinned while a circle opens from the centre to show the reel | Scroll-linked | Opening the first project |
| Cursor | Pointer | 56 px ring using exclusion blending; becomes a black disc reading PLAY or VIEW CASE | Follows with lag | Labelled cursor on projects; desktop with a mouse only |
| Testimonials | Scroll | Stacked portraits fan out into a row, centre one lit | Scroll-linked | Skip unless there are real quotes |
| Awards list | Hover, click | Row inverts to white as text shifts and a cover preview wipes in; accordion opens below a sticky heading | About 0.3 to 0.9 s (seen) | Best pattern for the wider project index |
| Work list | Scroll | Small thumbnails grow to full size at the centre of the screen, then shrink | Scroll-linked | Strong for featured work |
| Scroll or grid switch | Click | Work reflows into a four-column staggered grid | About 1 s (seen) | Unnecessary for about five projects |
| Page transition | Click | Old page shrinks into the click point, lime fills, the new page opens from the same point | About 2 s (seen) | Same principle, under 0.9 s |
| Mobile menu | Tap | Page slides left as a full-screen numbered list slides in | About 0.5 s (seen) | Full-screen menu with big type |
| Footer | Scroll | Lime flood, black wordmark, contact form | Scroll | Full accent flood as the finale |
| 404 | Page load | A yellow rubber duck instead of the rabbit, with a 404 marquee | Automatic | A joke that belongs to our concept |

### Why it works

1. One character, one colour, one typeface. Everything else is restraint.
2. Sections hand over to each other: hole to hero, mascot to dust, marquee to reel.
3. It is funny. The duck and the smiley make it feel written by people.

### Where we can do better

- Reduced motion: with the setting on, the mascot and particles still ran.
- Loading time and download size.
- The nav is very small and low in contrast over some images.

## Ronak: what the evidence shows

Based on public GitHub only. **No resume was in the workspace.**

| Project | Evidence | Role |
| --- | --- | --- |
| Vybe | MERN social app, about 12.9k lines, 14 test files, GitHub Actions. Presence that respects privacy, a 5 s offline grace period, socket flood limits, optimistic toggles that roll back to the last confirmed state. Live. | Lead |
| ScoreHive | React Native cricket scorer, about 5.9k lines. A ball-by-ball rules engine: strike rotation, extras, bowler credit by dismissal type, 20-step undo, PDF scorecards. README says "to be added". | Lead, most original |
| Trivya Care | Next.js hospital system, about 16.2k lines. Three roles, appointments, availability, medical records. Its linked demo returns 404. | Featured |
| Nitrutsav '26 events | Merged pull request to DSC NIT Rourkela, about 1,800 added lines. Stage animations written as pure functions of scroll offset. | Featured, best proof of motion skill |
| Expense Tracker | Local-first React Native app, about 5k lines. SQLite transactions, money stored in paise, split bills, Excel export, APK. | Featured |
| Twitter clone, Whisper, NewsDash, Xangoes schema work | Solid but smaller, or tutorial-shaped | Index list |
| Leadify clone, Dashboard-MUI, Real Estate, Nike page, Snake, Forever, others | Practice work | Leave out |

Pattern: full-stack across web and mobile, and strongest where rules get fiddly (cricket scoring, presence, money, scheduling).

### To resolve with Ronak

- Resume, graduation year, experience, hackathons, achievements.
- Role in DSC NIT Rourkela.
- Vybe's current form arrived in four commits on 27 Dec 2026. He should be ready to explain it in depth.
- Trivya demo is down. The Twitter clone backend did not answer within 50 s. Vybe was still on its splash screen after about 4 s.
- No repository contains usable product screenshots.
