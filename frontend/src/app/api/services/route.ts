import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const services = [
    {
      id: 1,
      title: 'Web Development',
      description: 'Building modern and responsive websites using React & Next.js.',
      icon: '💻',
    },
    {
      id: 2,
      title: 'Backend & APIs',
      description: 'Creating high-performance REST APIs with FastAPI and Node.js.',
      icon: '⚡',
    },
    {
      id: 3,
      title: 'Database Design',
      description: 'Designing scalable database schemas using PostgreSQL and SQLite.',
      icon: '🗄️',
    },
    {
      id: 4,
      title: 'Deployment & DevOps',
      description: 'Deploying apps with Docker, CI/CD pipelines, and cloud hosting.',
      icon: '🚀',
    },
  ];

  return NextResponse.json(services, { status: 200 });
}
