import React from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';

const TIMELINE_DATA = [
  {
    period: 'Feb 2026 - Present',
    role: 'Full-Stack Software Engineer',
    company: 'Miracle ITES and VLTD Pvt Ltd,',
    description:
      'Architecting resilient distributed microservices using FastAPI, Redis caching, and Next.js frontend interfaces. Reduced average API latency by 38% through query optimization and connection pooling.',
    technologies: ['Python FastAPI', 'Next.js', 'TypeScript', 'PostgreSQL', 'Docker', 'Redis', 'Kubernetes', 'AWS'],
  },
  {
    period: 'Sep 2025 - Nov 2025',
    role: 'MERN Stack Developer Intern',
    company: 'Sky Info Group, Bhopal',
    description:
      'Developed the backend for an ED-Tech platform, using Node.js, Express.js, and MongoDB. This backend enables users to create, consume, and rate educational content.Built responsive, component-based React.js interfaces for creating, consuming, and rating educational content.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'React.js',  'GitOps'],
  },
  {
    period: '2021 - 2025',
    role: 'B.Tech in Computer Science & Engineering-Data Science',
    company: 'Oriental College of Technology, Bhopal',
    description:
      'Graduated with distinction. Core coursework in Data Structures, Algorithms, Distributed Systems, Operating Systems, Database Management Systems, and Software Architecture.',
    technologies: ['C++', 'Python', 'Computer Networks', 'DBMS', 'OOPS', 'Software Engineering', 'DSA'],
  },
];

export default function Timeline() {
  return (
    <section id="experience" className="py-5">
      <Container>
        <div className="text-center mb-5">
          <Badge bg="secondary" className="px-3 py-2 text-uppercase mb-2">
            Career Journey
          </Badge>
          <h2 className="display-6 fw-bold text-white">Interactive Experience Timeline</h2>
          <p className="text-secondary max-w-600 mx-auto">
            A chronological progression of engineering roles, system scale, and high-impact milestones.
          </p>
        </div>

        <Row className="justify-content-center">
          <Col lg={9}>
            <div className="timeline-wrapper">
              {TIMELINE_DATA.map((item, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="glass-card p-4">
                    <div className="d-flex flex-wrap justify-content-between align-items-center mb-2">
                      <h4 className="fw-bold text-white mb-0">{item.role}</h4>
                      <span className="badge bg-dark border border-secondary text-info font-monospace py-2 px-3 mt-2 mt-sm-0">
                        {item.period}
                      </span>
                    </div>
                    <div className="text-primary fw-medium mb-3">
                      <i className="bi bi-briefcase me-2"></i>
                      {item.company}
                    </div>
                    <p className="text-secondary mb-3">{item.description}</p>
                    <div className="d-flex flex-wrap gap-1">
                      {item.technologies.map((tech, idx) => (
                        <span key={idx} className="tech-chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

