'use client';

import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Badge, Spinner } from 'react-bootstrap';
import { api } from '@/utils/api';
import { Project } from '@/types';
import ProjectModal from './ProjectModal';

const CATEGORIES = ['All', 'Full-Stack', 'Backend', 'Frontend', 'DevOps & Cloud'];

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalShow, setModalShow] = useState(false);

  const loadProjects = async (category: string) => {
    setLoading(true);
    try {
      const data = await api.getProjects(category);
      setProjects(data);
    } catch (err: any) {
      console.warn('Backend API unreachable, using fallback preview projects:', err.message);
      // Clean fallback if API is starting
      setProjects([
        {
          id: 1,
          title: 'CloudScale Distributed Observability Platform',
          description:
            'High-throughput telemetry ingestion & log aggregation engine built with FastAPI, and ClickHouse.',
          category: 'Backend',
          is_featured: true,
          tech_stack: ['FastAPI', 'Python', 'Docker', 'Kubernetes', 'PostgreSQL'],
          github_link: 'https://github.com',
          live_link: 'https://demo.io',
          created_at: new Date().toISOString(),
        },
        {
          id: 2,
          title: 'Nexus AI Developer Copilot & Codebase QA',
          description:
            'Context-aware LLM developer assistant using RAG embeddings to index multi-repo codebases and automate PR review summaries.',
          category: 'Full-Stack',
          is_featured: true,
          tech_stack: ['Next.js', 'FastAPI', 'Gemini API', 'TypeScript', 'TailwindCSS'],
          github_link: 'https://github.com',
          live_link: 'https://demo.io',
          created_at: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects(activeCategory);
  }, [activeCategory]);

  const handleOpenModal = (project: Project) => {
    setSelectedProject(project);
    setModalShow(true);
  };

  return (
    <section id="projects" className="py-5">
      <Container>
        <div className="text-center mb-5">
          <Badge bg="secondary" className="px-3 py-2 text-uppercase mb-2">
            Engineering Portfolio
          </Badge>
          <h2 className="display-6 fw-bold text-white">Featured Systems &amp; Software Projects</h2>
          <p className="text-secondary max-w-600 mx-auto">
            Production-grade open source platforms, microservices, and high-performance web applications.
          </p>

          {/* Category Filter Pills */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`category-filter-btn ${activeCategory === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="info" />
            <p className="text-muted mt-3">Fetching projects from API...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-5 glass-card">
            <i className="bi bi-folder2-open display-4 text-muted mb-3"></i>
            <h5 className="text-white">No projects found in this category</h5>
            <p className="text-muted">Switch filter or add new projects from the Admin Dashboard.</p>
          </div>
        ) : (
          <Row className="g-4">
            {projects.map((project) => (
              <Col md={6} lg={4} key={project.id}>
                <div className="glass-card p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    {/* Header info */}
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="badge bg-dark border border-secondary text-info">
                        {project.category}
                      </span>
                      {project.is_featured && (
                        <span className="badge bg-warning bg-opacity-10 text-warning border border-warning border-opacity-25">
                          <i className="bi bi-star-fill me-1"></i> Featured
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h5 className="fw-bold text-white mb-2">{project.title}</h5>

                    {/* Description */}
                    <p className="text-secondary small mb-4" style={{ minHeight: '60px' }}>
                      {project.description}
                    </p>

                    {/* Tech stack tags */}
                    <div className="d-flex flex-wrap gap-1 mb-4">
                      {project.tech_stack?.slice(0, 5).map((tech, idx) => (
                        <span key={idx} className="tech-chip">
                          {tech}
                        </span>
                      ))}
                      {project.tech_stack?.length > 5 && (
                        <span className="tech-chip text-muted">
                          +{project.tech_stack.length - 5}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Footer actions */}
                  <div className="d-flex align-items-center justify-content-between pt-3 border-top border-secondary border-opacity-25 mt-auto">
                    <button
                      onClick={() => handleOpenModal(project)}
                      className="btn btn-sm btn-cyber-outline"
                    >
                      <i className="bi bi-file-earmark-text me-1"></i> Details
                    </button>

                    <div className="d-flex gap-2">
                      {project.github_link && (
                        <a
                          href={project.github_link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-secondary hover-white fs-5"
                          title="GitHub Repository"
                        >
                          <i className="bi bi-github"></i>
                        </a>
                      )}
                      {project.live_link && (
                        <a
                          href={project.live_link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-info hover-white fs-5"
                          title="Live Preview"
                        >
                          <i className="bi bi-box-arrow-up-right"></i>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        )}
      </Container>

      {/* Project Details Modal */}
      <ProjectModal
        show={modalShow}
        onHide={() => setModalShow(false)}
        project={selectedProject}
      />
    </section>
  );
}

