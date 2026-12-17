'use client';

import React, { useState, useEffect } from 'react';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export default function ServicesClientPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadServices = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch('/api/services');

      if (!res.ok) {
        throw new Error(`Failed to fetch: Status ${res.status}`);
      }

      const data: Service[] = await res.json();
      setServices(data);
    } catch (err: any) {
      setError(err.message || 'Error fetching services data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Services load ho rahi hain...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5 text-center text-danger">
        <h3>Error: {error}</h3>
        <p className="text-muted">Backend server check karein ya retry karein.</p>
        <button className="btn btn-primary mt-3" onClick={loadServices}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Our Services ({services.length})</h1>
        <button className="btn btn-outline-secondary btn-sm" onClick={loadServices}>
          🔄 Refresh Data
        </button>
      </div>

      <div className="row g-4">
        {services.map((item) => (
          <div key={item.id} className="col-md-6">
            <div className="card p-3 shadow-sm h-100">
              <span style={{ fontSize: '2.5rem' }}>{item.icon}</span>
              <h4 className="mt-2">{item.title}</h4>
              <p className="text-muted">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
