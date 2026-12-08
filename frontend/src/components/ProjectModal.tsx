'use client';

import React from 'react';
import { Modal, Button, Badge } from 'react-bootstrap';
import { Project } from '@/types';

interface ProjectModalProps {
  show: boolean;
  onHide: () => void;
  project: Project | null;
}

export default function ProjectModal({ show, onHide, project }: ProjectModalProps) {
  if (!project) return null;

  return (
    <Modal
      show={show}
      onHide={onHide}
      size="lg"
      centered
      contentClassName="modal-content-cyber"
    >
      <Modal.Header closeButton closeVariant="white" className="modal-header-cyber">
        <Modal.Title className="fw-bold text-white d-flex align-items-center gap-2">
          <span>{project.title}</span>
          {project.is_featured && (
            <Badge bg="warning" text="dark" className="fs-6">
              Featured
            </Badge>
          )}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="p-4">
        {project.image_url && (
          <div className="mb-4 rounded overflow-hidden border border-secondary border-opacity-50">
            <img
              src={project.image_url}
              alt={project.title}
              className="img-fluid w-100"
              style={{ maxHeight: '360px', objectFit: 'cover' }}
            />
          </div>
        )}

        <div className="mb-3">
          <span className="badge bg-primary bg-opacity-25 text-info border border-info border-opacity-25 me-2">
            Category: {project.category}
          </span>
          <span className="text-secondary small">
            Created: {new Date(project.created_at).toLocaleDateString()}
          </span>
        </div>

        <h5 className="text-white fw-bold mt-3">Summary</h5>
        <p className="text-secondary">{project.description}</p>

        {project.detailed_markdown && (
          <div className="mt-4 pt-3 border-top border-secondary border-opacity-25">
            <h5 className="text-white fw-bold mb-3">Technical Architecture &amp; Implementation</h5>
            <div className="bg-dark p-3 rounded border border-secondary border-opacity-25 font-monospace text-light small whitespace-pre-wrap">
              {project.detailed_markdown}
            </div>
          </div>
        )}

        <div className="mt-4 pt-3 border-top border-secondary border-opacity-25">
          <h6 className="text-uppercase text-secondary small fw-bold mb-2">Technologies Used</h6>
          <div className="d-flex flex-wrap gap-1">
            {project.tech_stack?.map((tech, idx) => (
              <span key={idx} className="tech-chip">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer className="modal-footer-cyber">
        {project.github_link && (
          <a
            href={project.github_link}
            target="_blank"
            rel="noreferrer"
            className="btn btn-cyber-outline"
          >
            <i className="bi bi-github me-2"></i>
            Source Code
          </a>
        )}
        {project.live_link && (
          <a
            href={project.live_link}
            target="_blank"
            rel="noreferrer"
            className="btn btn-cyber"
          >
            <i className="bi bi-box-arrow-up-right me-2"></i>
            Live Deployment
          </a>
        )}
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

