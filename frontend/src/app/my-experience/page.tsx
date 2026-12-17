'use client'

import React, { useState, useEffect } from "react"

interface Experience {
  id: number;
  role: string;
  company: string;
  duration: string;
  description: string;
}

export default function MyExperience() {
  const [experience, setExperience] = useState<Experience[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchExperience = async () => {
      try {
        // TODO: /api/experience se data fetch karo
      } catch {
        // TODO: setError(...)
      } finally {
        // TODO: setLoading(false)
      }
    }

    fetchExperience();
  }, []);

  if (loading) {
    return (
      <div className='container py-5 text-center'>
        <h3>Loading Experiences.... Please wait</h3>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h3>Error: {error}</h3>
      </div>
    )
  }

  return (
    <div>
      {/* TODO: experience.map(...) se cards render karo */}
    </div>
  )
}
