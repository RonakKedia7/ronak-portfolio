export const profiles = {
  github: "https://github.com/RonakKedia7",
  linkedin: "https://www.linkedin.com/in/ronakkedia7",
  leetcode: "https://leetcode.com/u/ronakkedia7/",
} as const;

/** Facts used in more than one place. Section numbers follow the over: 0.1 to 0.6. */
export const site = {
  name: "Ronak Kedia",
  username: "RonakKedia7",
  title: "Ronak Kedia’s Portfolio",
  description:
    "Ronak Kedia is a full-stack developer studying Computer Science and Engineering at NIT Rourkela. Open to internships and freelance work.",
  email: "ronakkediaind@gmail.com",
  resume: `/ronak-kedia-resume.pdf?v=${process.env.RESUME_VERSION}`,
  profiles: [
    { label: "GitHub", href: profiles.github },
    { label: "LinkedIn", href: profiles.linkedin },
    { label: "LeetCode", href: profiles.leetcode },
  ],
} as const;

export const sections = [
  { id: "home", number: "0.1", title: "Home" },
  { id: "about", number: "0.2", title: "About" },
  { id: "work", number: "0.3", title: "Featured Projects" },
  { id: "more-work", number: "0.4", title: "More Work" },
  { id: "experience", number: "0.5", title: "Skills & Experience" },
  { id: "contact", number: "0.6", title: "Resume & Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

type NavItem = { label: string; covers: SectionId[] } & (
  | { section: SectionId; href?: undefined }
  | { section?: undefined; href: string }
);

/** Header links. `covers` lists the sections that mark the link as current. */
export const mainNav: NavItem[] = [
  { label: "Work", section: "work", covers: ["work", "more-work"] },
  { label: "About", section: "about", covers: ["about"] },
  { label: "Resume", href: site.resume, covers: [] },
  { label: "Contact", section: "contact", covers: ["contact"] },
];
