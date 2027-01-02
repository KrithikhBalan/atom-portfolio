export interface CareerRole {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const careerHighlights = [
  {
    title: 'Real-World Builds',
    description: 'Contribute directly to live websites, web apps, mobile builds, and product deliveries.',
  },
  {
    title: 'Direct Mentorship',
    description: 'Learn alongside our engineering team through hands-on reviews and clear feedback.',
  },
  {
    title: 'Modern Stack',
    description: 'Work with TypeScript, React, Next.js, Flutter, Node.js, and cloud workflows.',
  },
  {
    title: 'Growth Focused',
    description: 'Build strong technical judgment, clean coding habits, and portfolio-ready work.',
  },
];

export const careerBenefits = careerHighlights;

export const careerTracks = [
  'Full-Time Opportunity',
  'Internship (6 Months)',
  'Project Collaboration',
] as const;

export const openRolesData: CareerRole[] = [
  {
    id: 'career-development',
    title: 'Career Development Program',
    department: 'Engineering & Product',
    type: 'Multiple Tracks',
    location: 'Remote / Hybrid',
    summary:
      'Build your career with DOVA TECHNOLOGY. Whether you are a developer, designer, or emerging builder looking to grow on real-world projects, we welcome driven talent.',
    responsibilities: [
      'Contribute to responsive websites, web apps, and mobile solutions',
      'Collaborate during code reviews, QA checks, and documentation',
      'Follow clean engineering workflows, Git standards, and delivery goals',
    ],
    requirements: [
      'Strong curiosity and commitment to writing clean, maintainable work',
      'Fundamentals in web, mobile, or UI/product development',
      'Clear communication and ownership mindset',
    ],
  },
];
