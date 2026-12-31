# Ronak Kedia's Portfolio

The personal portfolio of Ronak Kedia, a full-stack developer studying Computer Science and Engineering at NIT Rourkela.

The site is a night cricket match. The O in RONAK is a pink cricket ball. Scrolling lifts it out of the name, a left-hander's cover drive sends it away, and it travels through every section until it lands in the name again at the bottom of the page.

![The first screen: the name RONAK under floodlights, with a pink cricket ball as the O](src/app/opengraph-image.jpg)

| | |
| --- | --- |
| Live site | [ronak-portfolio-mu.vercel.app](https://ronak-portfolio-mu.vercel.app) |
| Case study | [RKS Jewellers](https://ronak-portfolio-mu.vercel.app/work/rks-jewellers) |
| Resume | [PDF](https://ronak-portfolio-mu.vercel.app/ronak-kedia-resume.pdf) |
| Built with | Next.js, React, TypeScript, Tailwind CSS, GSAP, OGL (WebGL) |
| Hosting | Vercel |

## Contents

- [The idea](#the-idea)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [How the animation works](#how-the-animation-works)
- [Pages](#pages)
- [Contact form](#contact-form)
- [Design system](#design-system)
- [Responsive design](#responsive-design)
- [Accessibility](#accessibility)
- [Performance](#performance)
- [SEO and sharing](#seo-and-sharing)
- [Continuous integration](#continuous-integration)
- [Deployment](#deployment)
- [Editing the content](#editing-the-content)
- [Rights](#rights)

## The idea

An over in cricket has six balls, and the homepage has six sections. Each one is numbered the way a scorer would write it.

| Ball | Section | What it holds | What the ball does |
| --- | --- | --- | --- |
| 0.1 | Home | Name and introduction | Leaves the O and is hit by a cover drive drawn in light |
| 0.2 | About | Introduction, portrait and player card | Lights the text, goes round behind the portrait and lands on the card |
| 0.3 | Featured Projects | RKS Jewellers and ScoreHigh | Draws a gold ring around RKS Jewellers, then lights the ScoreHigh scorecard as it passes the scoring buttons |
| 0.4 | More Work | Vybe | Reaches a message that failed to send, and it goes through |
| 0.5 | Skills and Experience | Roles, education, achievements, skills | Bounces on the dividing lines and lights the skills |
| 0.6 | Resume and Contact | Resume, links, contact form | Is hit for six, floods the page pink and lands in the footer's O |

The animation is never required. Every section, link and project works without it, and it never takes over scrolling.

## Features

| Feature | Description |
| --- | --- |
| Continuous ball | One WebGL ball travels from the first screen to the footer and runs in reverse when scrolling up |
| Moving light | Text, panels and pictures are lit from wherever the ball is |
| Pitch map | Every bounce of a visit leaves a mark, and all of them appear on a map beside the contact form |
| Case study | A page about RKS Jewellers, with a price that changes as the visitor moves the gold rate |
| Page transitions | The project picture moves from the homepage into the case study |
| Custom pointer | A dot inside a ring drawn like the ball's seam, for mouse users only |
| Phone menu | A sheet that slides up from the bottom and closes with a swipe |
| Lost ball | A 404 page where the pointer is a torch and finding the ball leads home |
| Contact form | Checked in the browser and again on the server, with spam protection |
| Fallbacks | A drawn ball replaces the 3D one when WebGL is missing or the device is too slow |

## Tech stack

| Technology | Version | Responsibility |
| --- | --- | --- |
| [Next.js](https://nextjs.org) | 16.5 | App Router, static rendering, server action, image and font optimisation |
| [React](https://react.dev) | 19.3 | Components, form state and view transitions between pages |
| [TypeScript](https://www.typescriptlang.org) | 5.9 | Strict types throughout |
| [Tailwind CSS](https://tailwindcss.com) | 4.3 | Design tokens and layout utilities, beside hand-written CSS for the scenes |
| [GSAP](https://gsap.com) | 3.15 | The frame loop and the timelines of both shots |
| [OGL](https://github.com/oframe/ogl) | 1.0 | A small WebGL library that draws the ball, its trail and the light |
| [Resend](https://resend.com) | API | Delivers messages from the contact form |
| [ESLint](https://eslint.org) | 10 | Linting, with every warning treated as an error |
| [GitHub Actions](https://github.com/features/actions) | | Lint, type and build checks |
| [Vercel](https://vercel.com) | | Hosting and deployment |

Some common choices were left out on purpose:

| Not used | Reason |
| --- | --- |
| Three.js | The scene is one ball and a few effects, so a much smaller library is enough |
| A smooth-scrolling library | Native scrolling behaves as visitors expect on every device |
| GSAP ScrollTrigger | One small scroll listener covers everything the page needs |
| A physics engine | The ball's route is planned, so it always ends in the right place |

## Getting started

Node.js 20.9 or newer is required. The CI checks run on Node.js 26.

```bash
git clone https://github.com/RonakKedia7/ronak-portfolio.git
cd ronak-portfolio
npm install
npm run dev
```

The site then runs at [http://localhost:3000](http://localhost:3000). It works without any configuration, except that the contact form cannot send messages.

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm start` | Serves the production build |
| `npm run lint` | Runs ESLint and the style check, and fails on any warning |
| `npm run typecheck` | Generates the route types and checks TypeScript |

### Environment variables

Copy `.env.example` to `.env.local` and fill in what is needed. Git ignores every `.env` file except the example.

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | For the contact form | Key used to send messages through Resend |
| `GOOGLE_SITE_VERIFICATION` | No | Code that proves to Google Search Console who owns the site |
| `CONTACT_FROM` | No | Sender address, once a domain is verified with Resend |
| `NEXT_PUBLIC_SITE_URL` | No | The site's own domain. Without it, Vercel's production address is used |

With a real key set, submitting the form on a local server sends a real email.

### Testing options

Add these to the address of the homepage:

| Address | Effect |
| --- | --- |
| `/?stats` | Shows the frame rate, the slowest frame and the current quality level. Also works on the case study |
| `/?ball=flat` | Uses the drawn ball instead of WebGL |

## Project structure

```text
.
├── .github/workflows/    Lint, type and build checks
├── scripts/              Style check used by the lint command
├── public/               Files that need a fixed address: resume and app icons
├── src/
│   ├── actions/          Server action for the contact form
│   ├── app/              Routes, metadata, icons and preview images
│   │   └── work/         Case studies
│   ├── assets/           Files used by the code
│   │   ├── cursors/      Images for the mouse pointer
│   │   ├── images/       Project screenshots
│   │   └── textures/     Background grain
│   ├── components/
│   │   ├── contact/      Contact form
│   │   ├── cricket/      Ball, name, crease, gold ring, pitch map and lost ball
│   │   ├── layout/       Header, phone menu, section dots, section frame and footer
│   │   ├── projects/     Project previews and the adjustable price
│   │   ├── sections/     The six sections of the homepage
│   │   └── ui/           Links, buttons, logo, pointer and page transitions
│   ├── content/          Text, links and project details
│   ├── hooks/            Shared React hooks
│   ├── lib/              Metadata, site address and form checks
│   ├── motion/
│   │   ├── ball/         WebGL renderer, shaders and the drawn fallback
│   │   ├── effects/      Route, light, bounce marks and pointer
│   │   ├── scenes/       Each scene the ball plays
│   │   └── utils/        Timing, frame rate and measuring helpers
│   └── styles/           Global styles and one stylesheet for each part of the site
├── .env.example          Template for the environment variables
├── eslint.config.mjs     Lint rules
├── next.config.ts        Next.js settings and response headers
└── tsconfig.json         TypeScript settings
```

### Conventions

| Topic | Convention |
| --- | --- |
| Imports | `@/` points to `src/`. Files in the same folder import each other with `./` |
| Components | One file for each component and its close helpers, named in PascalCase |
| Other modules | Named in camelCase after what they do |
| Images used by the code | `src/assets`, so the build can optimise them and browsers can cache them for a long time |
| Files with a fixed address | `public` |
| Site icons and link previews | `src/app`. Next.js finds `favicon.ico`, `icon.svg`, `apple-icon.png` and `opengraph-image.jpg` there by name and adds them to the page, so they cannot move to `src/assets` |
| Text and links used in several places | `src/content`, not inside components |

The motion code is independent of React. A component passes in its elements when it appears and calls one clean-up function when it leaves, so scrolling never causes React to render again.

## How the animation works

### From scroll to picture

```mermaid
flowchart LR
  A[Scroll position] --> B[Route<br>motion/effects/journey.ts]
  M[BallStop marks<br>in the layout] --> B
  B --> C[Ball position<br>size and roll]
  S[Scenes<br>shot, ring, finish] --> C
  C --> D[Renderer<br>WebGL or drawn]
  C --> E[Lighting<br>CSS variables]
  C --> F[Pitch map<br>bounce marks]
  D --> Q{Frames too slow?}
  Q -->|Yes| R[Lower the quality]
  R --> D
```

The frame loop runs only while something is moving. When the page is still, it stops completely.

### The route

The ball's path is not written as coordinates. Invisible `BallStop` marks sit inside the normal layout, and the route is a smooth curve through them. When the layout changes for another screen size, the route follows.

```tsx
<BallStop at={0.55} land className="right-[14%] top-24 w-14" />
```

| Property | Meaning |
| --- | --- |
| `className` | Position and size. The width of the mark is the width of the ball |
| `at` | How far down the screen the ball should be when it arrives, from 0 to 1 |
| `hop` | Height in pixels of the hop to the next mark |
| `land` | The ball touches the ground here, and light spreads from it |
| `scene` | Hands the ball to a whole scene: the gold ring or the last shot |

### The scenes

| Scene | File | Behaviour |
| --- | --- | --- |
| Floodlights | `src/motion/scenes/lightsOn.ts` | Plays once per session on the first visit. Any key, tap or scroll ends it |
| Cover drive | `src/motion/scenes/coverDrive.ts` | Scrolling lifts the ball. Past a set point the shot plays by itself, and it rewinds when scrolling up |
| Gold ring | `src/motion/scenes/ring.ts` | Follows the scroll on large screens and plays by itself on phones |
| Last shot | `src/motion/scenes/finish.ts` | An arc of light loops overhead, the ball goes for six and pink floods the page |
| Case study | `src/motion/scenes/caseRide.ts` | Takes the ball through the RKS Jewellers page |
| Lost ball | `src/motion/scenes/torch.ts` | Moves the torch on the 404 page and hides the ball in one of three places |

### Supporting modules

| File | Responsibility |
| --- | --- |
| `src/motion/effects/journey.ts` | Builds the route from the marks and works out position and roll |
| `src/motion/effects/lighting.ts` | Tells each lit area where the ball is |
| `src/motion/effects/nameLight.ts` | Moves the light across the letters of the name |
| `src/motion/effects/pitch.ts` | Records the bounces and draws them on the pitch map |
| `src/motion/effects/pointer.ts` | Moves the stitched ring around the mouse pointer |
| `src/motion/utils/quality.ts` | Measures frame times and lowers the effects when needed |
| `src/motion/utils/whenQuiet.ts` | Delays the 3D ball until the browser has nothing urgent to do |
| `src/motion/utils/settings.ts` | Holds the main timings in one place |

### Drawing the ball

The ball is a single square with a fragment shader that calculates the sphere, leather, seam and shine for each pixel. There is no 3D model and no image to download. The trail, the arcs of light, the dust and the glow are separate shaders in `src/motion/ball/shaders.ts`.

### Light on the page

As the ball moves, `src/motion/effects/lighting.ts` gives nearby elements three CSS variables. The styles use them to brighten text and panels.

| Variable | Meaning |
| --- | --- |
| `--bx` | Horizontal distance from the element's left edge to the ball |
| `--by` | Vertical distance from the element's top edge to the ball |
| `--near` | How close the ball is, from 0 to 1 |

They are registered so that child elements do not inherit them, which keeps each update from restyling everything inside a lit area.

The name on the first screen works differently. Its letters are drawn once in grey and once in white, and the white copy is seen only through a soft round mask. Only the mask moves, so the large letters are not redrawn on every frame of the scroll.

### Quality levels

The site measures its own frame times. If the median of 45 frames is slower than 25 milliseconds, it drops one level.

| Level | Effects | Highest pixel density |
| --- | --- | --- |
| 0 | Everything | 2 |
| 1 | No dust | 1.5 |
| 2 | No dust, shorter trail | 1 |
| 3 | WebGL is replaced by the drawn ball | Not applicable |

## Pages

| Route | Contents |
| --- | --- |
| `/` | The six sections |
| `/work/rks-jewellers` | Case study: the problem, the role, the hardest parts and an adjustable price |
| Any other address | The Lost ball page, returned with a 404 status |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Generated by Next.js |

### Projects shown

| Project | What it is | Links |
| --- | --- | --- |
| RKS Jewellers | An online shop, admin dashboard and API for a gold seller in Nepal, built alone | [Live](https://www.rksjewellers.com), [Case study](https://ronak-portfolio-mu.vercel.app/work/rks-jewellers) |
| ScoreHigh | An offline-first cricket scorer with unlimited undo and live scores, on one scoring engine shared by the app, server and live page | [Live](https://scorehigh-steel.vercel.app), [Code](https://github.com/RonakKedia7/ScoreHigh) |
| Vybe | A social app with posts, 24-hour stories and live chat | [Live](https://vybe-7cxc.onrender.com/), [Code](https://github.com/RonakKedia7/vybe) |

## Contact form

```mermaid
sequenceDiagram
  participant V as Visitor
  participant F as Form
  participant S as Server action
  participant R as Resend
  V->>F: Send message
  F->>F: Check the fields
  F->>S: Submit
  S->>S: Check the hidden field, then the fields again
  S->>R: Send the email
  R-->>S: Result
  S-->>F: Sent, or failed with the text kept
```

| Case | Result |
| --- | --- |
| A field is empty or invalid | A message appears beside the field, and the first one is focused |
| The hidden field is filled in | Treated as spam. Nothing is sent |
| The key is missing or Resend fails | The visitor keeps the text and is offered the email address |
| Resend does not answer in 10 seconds | Treated as a failure |

## Design system

### Colour

| Name | Value | Use |
| --- | --- | --- |
| Night | `#0A0B10` | Main background |
| Dusk | `#101219` | Background after the opening shot |
| Stand | `#14161E` | Panels |
| Floodlight | `#F3F4EE` | Text |
| Haze | `#9295A3` | Secondary text |
| Ball | `#FF3E78` | The ball, main accents and the last section |
| Gold | `#D9A441` | RKS Jewellers only |

The background becomes slightly lighter with each section, and turns pink at the end.

### Typography

| Font | Use |
| --- | --- |
| [Archivo](https://fonts.google.com/specimen/Archivo) | Headings, text and the name. Its variable width lets the letters squeeze when the ball is hit |
| [Martian Mono](https://fonts.google.com/specimen/Martian+Mono) | Small labels and numbers |

Both fonts are served from the site itself through `next/font`.

## Responsive design

| Screen | What changes |
| --- | --- |
| Laptop and desktop | The full scenes, six section dots and the custom pointer |
| Tablet | Projects are stacked, and the ball takes a route around the text |
| Phone | A shorter first screen, a menu from the bottom, a separate route for the ball and smaller light |
| Phone held sideways | Smaller type in two columns, clear of the name |

Heights allow for a phone browser's toolbars, so the scenes stay in place when the toolbars hide.

## Accessibility

| Area | Approach |
| --- | --- |
| Reduced motion | The ball stays in the name and the finished page is shown without the scenes |
| Keyboard | Everything can be reached, focus is visible, and the first link skips to the content |
| Screen readers | Real headings and labels. Decorative drawings are hidden, and links that open a new tab say so |
| Forced colours | Lit text falls back to the system colours |
| Without JavaScript | The content, links and drawn ball are still there |
| Pointer | Touch screens and text fields keep their normal behaviour |

## Performance

| Measure | Result |
| --- | --- |
| Lighthouse, both pages, phone and desktop | 100 in all four categories |
| Scrolling | About 60 frames per second on an Apple M5 laptop and on a simulated slower phone |

Lighthouse was run on the live site on 29 December 2026. Scores vary between runs and devices.

What keeps it fast:

- The pages are rendered ahead of time.
- The 3D ball loads after the page is usable. A drawn ball holds its place until then.
- Animation mostly moves and fades layers that are already drawn.
- Blend effects that make the browser redraw the whole screen are not allowed. `scripts/check-styles.mjs` checks this on every push.
- Images are served as AVIF or WebP at the size each screen needs.

## SEO and sharing

| Item | Location |
| --- | --- |
| Titles, descriptions and canonical addresses | `src/app/layout.tsx`, `src/lib/metadata.ts` |
| Preview images for shared links | `opengraph-image.jpg` beside each page |
| Structured data linking the site, the profiles and the case study to one person | `src/lib/structuredData.ts` |
| Google Search Console code | `GOOGLE_SITE_VERIFICATION` in the environment |
| Sitemap, robots and manifest | `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/manifest.ts` |
| Icons | `src/app/icon.svg`, `src/app/favicon.ico`, `src/app/apple-icon.png` |

## Continuous integration

`.github/workflows/ci.yml` runs on every pull request and every push to `main`. The three checks run side by side, and a newer push cancels an older run.

| Check | Command |
| --- | --- |
| Lint | `npm run lint` |
| Types | `npm run typecheck` |
| Build | `npm run build` |

## Deployment

The site is hosted on Vercel, and every push to `main` updates it.

1. Import the repository at [vercel.com/new](https://vercel.com/new) and keep the default build settings.
2. Add `RESEND_API_KEY` under Environment Variables.
3. Deploy.
4. To follow the site in Google Search, open [Search Console](https://search.google.com/search-console), add the site as a URL prefix, copy the code from the HTML tag check into `GOOGLE_SITE_VERIFICATION`, deploy again, then submit `sitemap.xml`.
5. After connecting a domain, set `NEXT_PUBLIC_SITE_URL` to its full address and deploy again.

These response headers are set in `next.config.ts`:

| Header | Purpose |
| --- | --- |
| `Content-Security-Policy: frame-ancestors 'none'` | Other sites cannot show this one inside theirs |
| `X-Content-Type-Options: nosniff` | Browsers do not guess file types |
| `Referrer-Policy` | Other sites receive only the domain, not the full address |
| `Permissions-Policy` | Camera, microphone and location are switched off |

## Editing the content

| To change | Edit |
| --- | --- |
| Name, email, social links, navigation | `src/content/site.ts` |
| Player card, roles, education, achievements, skills | `src/content/experience.ts` |
| Project names and links | `src/content/projects.ts` |
| Project descriptions | `src/components/sections/FeaturedProjects.tsx`, `src/components/sections/MoreWork.tsx` |
| The case study | `src/app/work/rks-jewellers/page.tsx` |
| Resume | `public/ronak-kedia-resume.pdf` |
| Colours | The `@theme` block in `src/styles/globals.css` |
| Animation timing | `src/motion/utils/settings.ts` |

## Rights

Copyright 2026 Ronak Kedia. The code is public so that it can be read. No licence is granted to reuse it, and the text, resume, name and project images may not be reused.

## Author

| | |
| --- | --- |
| Name | Ronak Kedia |
| Available for | Internships and freelance work |
| Contact | [Contact form](https://ronak-portfolio-mu.vercel.app/#contact) |
| GitHub | [RonakKedia7](https://github.com/RonakKedia7) |
| LinkedIn | [ronakkedia7](https://www.linkedin.com/in/ronakkedia7) |
| LeetCode | [ronakkedia7](https://leetcode.com/u/ronakkedia7/) |
