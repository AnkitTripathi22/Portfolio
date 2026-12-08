'use client';

import React, { useEffect } from 'react';
import AppNavbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Timeline from '@/components/Timeline';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import { api } from '@/utils/api';

export default function HomePage() {
  useEffect(() => {
    // Increment read analytics on mount for home page
    api.trackPageView('home');
  }, []);

  return (
    <>
      <AppNavbar />
      <main className="flex-grow-1">
        <Hero />
        <Timeline />
        <Skills />
        <Projects />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

