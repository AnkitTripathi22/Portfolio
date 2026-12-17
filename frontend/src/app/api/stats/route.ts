import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const stats = {
    total_projects: 15,
    years_experience: '2.5+ Years',
    code_commits: 1420,
    satisfied_clients: 8,
    primary_role: 'Full Stack Engineer',
  };

  return NextResponse.json(stats, { status: 200 });
}
