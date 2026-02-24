
export const INTERNSHIPS = [
  {
    id: '1',
    title: 'Frontend Developer Intern',
    company: 'TechFlow Solutions',
    location: 'Remote',
    duration: '3 Months',
    stipend: '$500/month',
    description: 'Work with React and Tailwind CSS to build modern web interfaces.',
    requirements: ['React', 'Tailwind', 'TypeScript'],
    postedDate: '2024-02-20',
  },
  {
    id: '2',
    title: 'UI/UX Design Intern',
    company: 'Creative Studio',
    location: 'Remote',
    duration: '6 Months',
    stipend: '$400/month',
    description: 'Design beautiful user experiences for mobile and web apps.',
    requirements: ['Figma', 'Adobe XD', 'Prototyping'],
    postedDate: '2024-02-22',
  },
];

export const APPLICATIONS = [
  {
    id: '1',
    internshipId: '1',
    studentName: 'John Doe',
    email: 'john@example.com',
    status: 'Pending',
    appliedDate: '2024-02-23',
  },
  {
    id: '2',
    internshipId: '1',
    studentName: 'Jane Smith',
    email: 'jane@example.com',
    status: 'Accepted',
    appliedDate: '2024-02-21',
  },
];

export const TASKS = [
  {
    id: '1',
    studentId: 'student_1',
    title: 'Implement Login Page',
    description: 'Create a responsive login page with validation.',
    status: 'Completed',
    dueDate: '2024-03-01',
    score: 85,
    feedback: 'Great work on the UI, but check the mobile responsiveness again.',
  },
  {
    id: '2',
    studentId: 'student_1',
    title: 'Setup Redux Store',
    description: 'Configure global state management for the app.',
    status: 'In Progress',
    dueDate: '2024-03-05',
    score: null,
    feedback: null,
  },
];

export const ANALYTICS_DATA = [
  { name: 'Jan', applications: 45, hires: 12 },
  { name: 'Feb', applications: 52, hires: 15 },
  { name: 'Mar', applications: 48, hires: 10 },
  { name: 'Apr', applications: 70, hires: 22 },
  { name: 'May', applications: 61, hires: 18 },
];
