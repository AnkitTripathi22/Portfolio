'use client'

import React, { useState, useEffect } from 'react'

interface Stats {
  total_projects: number;
  years_experience: string;
  code_commits: number;
  satisfied_clients: number;
  primary_role: string;
}

export default function MyStats() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);

        const response = await fetch('/api/stats');

        if (!response.ok) {
          throw new Error(`Api Error: ${response.status}`);
        }
        const data: Stats = await response.json();
        setStats(data);
      } catch {
        setError('Error While fetching data');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div>
        <h2>Loadin Stat... Wait</h2>
      </div>
    );
  }

  if (error) {
    return (
      <h3>Error:{error}</h3>
    );
  }

  return (
    <div>
      <h2>Total Project: {stats.total_projects}</h2>
      <p>Years Experience:{stats.years_experience}</p>
      <div className='background-red'>
        <span>code commit : {stats.code_commits}</span>
      </div>
      <br />
      <p>Satisfied Clients:{stats.satisfied_clients}</p>
      <p>Primary Role:{stats.primary_role}</p>
    </div>
  );
}
