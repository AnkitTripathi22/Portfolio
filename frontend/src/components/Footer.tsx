import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer className="py-4 border-top border-secondary border-opacity-25 bg-dark bg-opacity-50 mt-auto">
      <Container>
        <Row className="align-items-center gy-3">
          <Col md={6} className="text-center text-md-start">
            <span className="text-secondary small">
              © {new Date().getFullYear()} Ankit Tripathi. Engineered with{' '}
              <span className="text-primary fw-bold">Next.js</span>,{' '}
              <span className="text-info fw-bold">FastAPI</span> &amp;{' '}
              <span className="text-success fw-bold">PostgreSQL</span>.
            </span>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded bg-dark border border-secondary border-opacity-50 text-secondary small">
              <span className="text-success">●</span>
              <span>API Gateway Online</span>
              <span className="text-muted">|</span>
              <span className="text-info font-monospace">Production-Ready Full-Stack</span>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

