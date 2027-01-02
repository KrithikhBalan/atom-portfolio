export interface CareerRole {
  id: string;
  title: string;
  department: 'Internship Program';
  type: '6-Month Internship';
  location: 'Remote / Hybrid';
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const careerBenefits = [
  {
    title: '6-Month Structured Track',
    description: 'Dedicated six months of guided hands-on learning across real web, mobile, and product deliverables.',
  },
  {
    title: 'Real Project Exposure',
    description: 'Move beyond theory by contributing directly to live websites, web apps, and mobile engineering workflows.',
  },
  {
    title: 'Direct Mentorship',
    description: 'Work closely with our core builders with practical code reviews and clear feedback.',
  },
  {
    title: 'Portfolio-Ready Work',
    description: 'Finish your 6-month internship with tangible technical experience and practical industry readiness.',
  },
];

export const openRolesData: CareerRole[] = [
  {
    id: 'six-month-internship',
    title: 'Intern — 6-Month Internship Program',
    department: 'Internship Program',
    type: '6-Month Internship',
    location: 'Remote / Hybrid',
    summary:
      'Join ATOM AI TECH as a 6-month intern to gain hands-on experience building modern websites, web applications, mobile apps, and digital products alongside our team.',
    responsibilities: [
      'Assist in building responsive websites, web apps, or mobile app features',
      'Collaborate during reviews, testing, and documentation updates',
      'Learn clean coding practices, Git workflows, and real project delivery',
    ],
    requirements: [
      'Strong curiosity and willingness to learn modern development tools',
      'Basic familiarity with HTML, CSS, JavaScript, or mobile/app fundamentals',
      'Available to commit consistently for the 6-month internship duration',
    ],
  },
];
