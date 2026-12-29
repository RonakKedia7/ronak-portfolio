import {profiles} from './site';

/** Shown beside the introduction, like the details on a cricketer's profile. */
export const playerCard = [
  {label: 'School', value: 'Kathmandu, Nepal'},
  {label: 'University', value: 'NIT Rourkela'},
  {label: 'Studying', value: 'Computer Science'},
  {label: 'Bats', value: 'Left-handed'},
  {label: 'Bowls', value: 'Right-arm leg spin'},
];

export const roles = [
  {
    title: 'Lead Full Stack Developer',
    place: 'RKS Jewellers',
    dates: 'May 2026 to present',
    text:
        'Sole developer of the storefront, admin dashboard, API, database and deployment.',
  },
  {
    title: 'Developer',
    place: 'WebWiz NIT Rourkela',
    dates: 'February 2026 to present',
    text:
        'Responsive web interfaces, built with other developers through Git and code reviews.',
  },
  {
    title: 'Developer',
    place: 'DSC NIT Rourkela',
    dates: 'February 2026 to present',
    text:
        'Helped run an online session for more than 100 participants, and contributed to the Nitrutsav ’26 events page and the Project Xangoes database schema.',
  },
];

export const education = {
  title: 'B.Tech in Computer Science and Engineering',
  place: 'NIT Rourkela',
  dates: 'July 2025 to May 2029',
  text: 'CGPA 8.76',
};

export const achievements:
    {figure: string; text: string; link?: {label: string; href: string}}[] = [
      {
        figure: '3rd',
        text:
            'of more than 200 participants at the Pravaah 2026 Web Hackathon, a 24-hour contest at IIT Bhubaneswar.'
      },
      {
        figure: '300+',
        text: 'problems solved on LeetCode.',
        link: {label: 'See my profile', href: profiles.leetcode}
      },
    ];

export const skills = [
  {group: 'Problem solving', items: ['C++', 'Data structures', 'Algorithms']},
  {
    group: 'Web',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS']
  },
  {group: 'Mobile', items: ['React Native', 'Expo']},
  {
    group: 'Server and real time',
    items: ['Node.js', 'Express', 'Socket.IO', 'REST APIs']
  },
  {group: 'Data', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQLite']},
  {
    group: 'Quality and delivery',
    items: ['Unit and integration testing', 'GitHub Actions', 'Vercel']
  },
  {group: 'Other languages', items: ['Python', 'C', 'SQL']},
];
