import React from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';

const SKILL_CATEGORIES = [
  {
    title: 'Languages & Core',
    icon: 'bi-code-square',
    color: 'text-primary',
    skills: [
      { name: 'Python 3', level: 'Advanced' },
      { name: 'TypeScript', level: 'Proficient' },
      { name: 'JavaScript (ES6+)', level: 'Advanced' },
      { name: 'SQL (PostgreSQL)', level: 'Advanced' },
      { name: 'Bash / Shell', level: 'Proficient' },
      { name: 'C++', level: 'Intermediate' },
    ],
  },
  {
    title: 'Backend & APIs',
    icon: 'bi-cpu-fill',
    color: 'text-info',
    skills: [
      { name: 'FastAPI', level: 'Advanced' },
      { name: 'SQLAlchemy / SQLModel', level: 'Advanced' },
      { name: 'YOYO and Alembic Migrations', level: 'Advanced' },
      { name: 'Pydantic v2', level: 'Advanced' },
      { name: 'JWT & OAuth2 Auth', level: 'Advanced' },
      { name: 'REST & WebSockets', level: 'Proficient' },
    ],
  },
  {
    title: 'Frontend & UI Frameworks',
    icon: 'bi-window-stack',
    color: 'text-success',
    skills: [
      { name: 'React.js', level: 'Advanced' },
      { name: 'Next.js (App Router)', level: 'Advanced' },
      { name: 'Bootstrap 5 / React-Bootstrap', level: 'Proficient' },
      { name: 'SASS / Modern CSS', level: 'Proficient' },
      { name: 'Responsive Web Design', level: 'Advanced' },
    ],
  },
  {
    title: 'DevOps & Infrastructure',
    icon: 'bi-boxes',
    color: 'text-warning',
    skills: [
      { name: 'Docker & Docker Compose', level: 'Proficient' },
      { name: 'Kubernetes (K8s)', level: 'Intermediate' },
      { name: 'PostgreSQL Database Tuning', level: 'Proficient' },
      { name: 'GitOps & CI/CD Pipelines', level: 'Intermediate' },
      { name: 'AWS EC2', level: 'Intermediate' },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-5 bg-dark bg-opacity-25">
      <Container>
        <div className="text-center mb-5">
          <Badge bg="secondary" className="px-3 py-2 text-uppercase mb-2">
            Technical Proficiency
          </Badge>
          <h2 className="display-6 fw-bold text-white">Categorized Tech Stack &amp; Skills</h2>
          <p className="text-secondary max-w-600 mx-auto">
            Battle-tested engineering competencies across backend architecture, modern frontend, and automated infrastructure.
          </p>
        </div>

        <Row className="g-4">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <Col md={6} lg={6} key={idx}>
              <div className="glass-card p-4 h-100">
                <div className="d-flex align-items-center gap-3 mb-4">
                  <div className="p-2 rounded bg-dark border border-secondary">
                    <i className={`bi ${cat.icon} fs-4 ${cat.color}`}></i>
                  </div>
                  <h4 className="fw-bold text-white mb-0">{cat.title}</h4>
                </div>

                <div className="d-flex flex-wrap gap-2">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="d-flex align-items-center justify-content-between p-2 px-3 rounded bg-dark bg-opacity-50 border border-secondary border-opacity-25 w-100"
                    >
                      <span className="text-light fw-medium">{skill.name}</span>
                      <span className="badge bg-secondary bg-opacity-25 text-info border border-secondary border-opacity-25 font-monospace">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

