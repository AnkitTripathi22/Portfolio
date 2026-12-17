import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const profileData = {
    name: 'Alex Morgan',
    role: 'Full Stack Developer',
    experience: '3 Years',
    location: 'Bangalore, India',
    bio: 'Passionate about building fast web apps with React and Next.js.',
  };

  return NextResponse.json(profileData);
}
