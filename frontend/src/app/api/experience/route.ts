import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const experiences = [
    {
      id: 1,
      role: 'Frontend Developer Intern',
      company: 'TechNova Solutions',
      duration: 'Jan 2025 - Jun 2025',
      description: 'Built responsive UI components using React and styled with Bootstrap.',
    },
    {
      id: 2,
      role: 'Junior Full Stack Developer',
      company: 'CloudForge Systems',
      duration: 'Jul 2025 - Present',
      description: 'Developing REST APIs with FastAPI, PostgreSQL, and building Next.js dashboards.',
    },
    {
      id: 3,
      role: 'Open Source Contributor',
      company: 'Developer Community',
      duration: '2024 - Present',
      description: 'Collaborating on open-source web tools and writing developer documentation.',
    },
  ];

  return NextResponse.json(experiences, { status: 200 });
}
