'use client';

import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const TYPING_PHRASES = [
  'Full-Stack Software Engineer',
  'Distributed Systems & Cloud Architect',
  'FastAPI & Next.js Production Builder',
  'DevOps & Kubernetes Enthusiast',
];

export default function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const currentPhrase = TYPING_PHRASES[phraseIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentPhrase.substring(0, displayText.length + 1));
        setTypingSpeed(90);

        if (displayText === currentPhrase) {
          setIsDeleting(true);
          setTypingSpeed(1800);
        }
      } else {
        setDisplayText(currentPhrase.substring(0, displayText.length - 1));
        setTypingSpeed(45);

        if (displayText === '') {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
          setTypingSpeed(400);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, phraseIndex, typingSpeed]);

  return (
    <section id="about" className="py-5 mt-5">
      <Container className="pt-4 pt-lg-5">
        <Row className="align-items-center min-vh-75 py-5">
          <Col lg={8} className="mx-auto text-center">
            {/* Status indicator */}
            <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-dark border border-secondary mb-4">
              <span className="spinner-grow spinner-grow-sm text-success" role="status"></span>
              <span className="text-secondary small fw-medium">Open for High-Impact Roles &amp; Systems Consulting</span>
            </div>

            {/* Main Greeting */}
            <h1 className="display-3 fw-bolder mb-3 text-white tracking-tight">
              Hi, I&apos;m <span className="gradient-text">Ankit Tripathi</span>
            </h1>

            {/* Dynamic Typing Title */}
            <div className="fs-3 fw-semibold text-light mb-4 font-monospace d-flex justify-content-center align-items-center min-height-50">
              <span className="text-info">&gt; </span>
              <span className="ms-2 gradient-text-cyan">{displayText}</span>
              <span className="typing-cursor">&nbsp;</span>
            </div>

            {/* Bio description */}
            <p className="lead text-secondary mb-5 px-lg-4 fs-5" style={{ lineHeight: '1.7' }}>
              Crafting resilient, high-concurrency cloud native architectures and fluid, responsive
              modern web applications. Focused on domain-driven backends, modern React/Next.js
              interfaces, and reproducible container workflows.
            </p>

            {/* Action buttons */}
            <div className="d-flex flex-wrap justify-content-center gap-3 mb-5">
              <a href="#projects" className="btn btn-cyber px-4 py-2">
                <i className="bi bi-code-slash me-2"></i>
                Explore Projects
              </a>
              <a href="#contact" className="btn btn-cyber-outline px-4 py-2">
                <i className="bi bi-chat-dots me-2"></i>
                Get in Touch
              </a>
              <a
                href="https://github.com/AnkitTripathi22"
                target="_blank"
                rel="noreferrer"
                className="btn btn-cyber-outline px-3 py-2"
                title="GitHub"
              >
                <i className="bi bi-github fs-5"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/ankit-tripathi-887721259"
                target="_blank"
                rel="noreferrer"
                className="btn btn-cyber-outline px-3 py-2"
                title="LinkedIn"
              >
                <i className="bi bi-linkedin fs-5"></i>
              </a>
            </div>

            {/* Key stats row */}
            <Row className="g-3 justify-content-center text-center pt-3 border-top border-secondary border-opacity-25">
              <Col xs={4} md={3}>
                <h4 className="fw-bold text-white mb-0">1+</h4>
                <small className="text-muted">Years Engineering</small>
              </Col>
              <Col xs={4} md={3}>
                <h4 className="fw-bold text-white mb-0">15+</h4>
                <small className="text-muted">Repos Shipped</small>
              </Col>
              <Col xs={4} md={3}>
                <h4 className="fw-bold text-white mb-0">99.9%</h4>
                <small className="text-muted">Production Uptime</small>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

