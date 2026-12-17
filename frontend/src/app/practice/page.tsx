'use client';

import React, { useState, useEffect } from 'react';

interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  tech_stack: string[];
  image_url?: string;
  live_link?: string;
  github_link?: string;
}

export default function PracticePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/projects');

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const data: Project[] = await response.json();
        setProjects(data);
      } catch (err: any) {
        setError(err.message || 'Error while fetching data');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <h3>Loading projects.... Please wait</h3>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5 text-center text-danger">
        <h3>Error: {error}</h3>
        <p>Make sure your backend is running on 8000 port</p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h1>My Projects ({projects.length})</h1>

      <div className="row g-4 mt-2">
        {projects.map((item) => (
          <div key={item.id} className="col-md-6">
            <div className="card h-100 shadow-sm p-3">
              {item.image_url && (
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="card-img-top mb-3 rounded"
                  style={{ maxHeight: '200px', objectFit: 'cover' }}
                />
              )}

              <h5>{item.title}</h5>
              <span className="badge bg-primary w-auto mb-2 align-self-start">
                {item.category}
              </span>
              <p className="text-muted">{item.description}</p>

              <div className="d-flex flex-wrap gap-1 mb-3">
                {item.tech_stack?.map((tech, idx) => (
                  <span key={idx} className="badge bg-secondary">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto d-flex gap-2">
                {item.live_link && (
                  <a href={item.live_link} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-primary">
                    Live Demo
                  </a>
                )}
                {item.github_link && (
                  <a href={item.github_link} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-dark">
                    Github
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
