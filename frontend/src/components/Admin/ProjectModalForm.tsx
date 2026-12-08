'use client';

import React, { useState, useEffect } from 'react';
import { Modal, Form, Button, Row, Col, Spinner, Alert } from 'react-bootstrap';
import { api, authStorage } from '@/utils/api';
import { Project, ProjectInput } from '@/types';

interface ProjectModalFormProps {
  show: boolean;
  onHide: () => void;
  projectToEdit: Project | null;
  onSuccess: () => void;
}

export default function ProjectModalForm({
  show,
  onHide,
  projectToEdit,
  onSuccess,
}: ProjectModalFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Full-Stack',
    description: '',
    detailed_markdown: '',
    tech_stack_input: '',
    image_url: '',
    live_link: '',
    github_link: '',
    is_featured: false,
  });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (projectToEdit) {
      setFormData({
        title: projectToEdit.title || '',
        category: projectToEdit.category || 'Full-Stack',
        description: projectToEdit.description || '',
        detailed_markdown: projectToEdit.detailed_markdown || '',
        tech_stack_input: projectToEdit.tech_stack ? projectToEdit.tech_stack.join(', ') : '',
        image_url: projectToEdit.image_url || '',
        live_link: projectToEdit.live_link || '',
        github_link: projectToEdit.github_link || '',
        is_featured: !!projectToEdit.is_featured,
      });
    } else {
      setFormData({
        title: '',
        category: 'Full-Stack',
        description: '',
        detailed_markdown: '',
        tech_stack_input: 'Next.js, FastAPI, PostgreSQL',
        image_url: '',
        live_link: '',
        github_link: '',
        is_featured: false,
      });
    }
    setErrorMsg('');
  }, [projectToEdit, show]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type } = target;
    const checked = target.checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    const token = authStorage.getToken() || undefined;
    const techStackArray = formData.tech_stack_input
      .split(',')
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    const payload: ProjectInput = {
      title: formData.title,
      category: formData.category,
      description: formData.description,
      detailed_markdown: formData.detailed_markdown,
      tech_stack: techStackArray,
      image_url: formData.image_url || null,
      live_link: formData.live_link || null,
      github_link: formData.github_link || null,
      is_featured: formData.is_featured,
    };

    try {
      if (projectToEdit) {
        await api.updateProject(projectToEdit.id, payload, token);
      } else {
        await api.createProject(payload, token);
      }
      onSuccess();
      onHide();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to save project. Ensure token is valid.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered contentClassName="modal-content-cyber">
      <Modal.Header closeButton closeVariant="white" className="modal-header-cyber">
        <Modal.Title className="fw-bold text-white">
          <i className={`bi ${projectToEdit ? 'bi-pencil-square' : 'bi-plus-circle'} me-2 text-info`}></i>
          {projectToEdit ? 'Edit Portfolio Project' : 'Create New Portfolio Project'}
        </Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit}>
        <Modal.Body className="p-4">
          {errorMsg && (
            <Alert variant="danger" dismissible onClose={() => setErrorMsg('')} className="py-2 small">
              {errorMsg}
            </Alert>
          )}

          <Row className="g-3">
            <Col md={8}>
              <Form.Group controlId="projectTitle">
                <Form.Label className="text-light small fw-medium">Project Title *</Form.Label>
                <Form.Control
                  type="text"
                  required
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Distributed Task Queue"
                  className="form-control-cyber"
                />
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group controlId="projectCategory">
                <Form.Label className="text-light small fw-medium">Category *</Form.Label>
                <Form.Select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="form-control-cyber"
                >
                  <option value="Full-Stack">Full-Stack</option>
                  <option value="Backend">Backend</option>
                  <option value="Frontend">Frontend</option>
                  <option value="DevOps & Cloud">DevOps &amp; Cloud</option>
                  <option value="AI/ML">AI/ML</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col xs={12}>
              <Form.Group controlId="projectDescription">
                <Form.Label className="text-light small fw-medium">Short Summary *</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  required
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Concise high-impact overview shown on project card..."
                  className="form-control-cyber"
                />
              </Form.Group>
            </Col>

            <Col xs={12}>
              <Form.Group controlId="projectTechStack">
                <Form.Label className="text-light small fw-medium">
                  Tech Stack (Comma-separated) *
                </Form.Label>
                <Form.Control
                  type="text"
                  name="tech_stack_input"
                  value={formData.tech_stack_input}
                  onChange={handleChange}
                  placeholder="FastAPI, PostgreSQL, Redis, Docker"
                  className="form-control-cyber"
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="projectGithub">
                <Form.Label className="text-light small fw-medium">GitHub Repo URL</Form.Label>
                <Form.Control
                  type="url"
                  name="github_link"
                  value={formData.github_link}
                  onChange={handleChange}
                  placeholder="https://github.com/..."
                  className="form-control-cyber"
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="projectLive">
                <Form.Label className="text-light small fw-medium">Live URL / Demo</Form.Label>
                <Form.Control
                  type="url"
                  name="live_link"
                  value={formData.live_link}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="form-control-cyber"
                />
              </Form.Group>
            </Col>

            <Col xs={12}>
              <Form.Group controlId="projectImage">
                <Form.Label className="text-light small fw-medium">Image Preview URL</Form.Label>
                <Form.Control
                  type="url"
                  name="image_url"
                  value={formData.image_url}
                  onChange={handleChange}
                  placeholder="https://images.unsplash.com/..."
                  className="form-control-cyber"
                />
              </Form.Group>
            </Col>

            <Col xs={12}>
              <Form.Group controlId="projectDetailedMarkdown">
                <Form.Label className="text-light small fw-medium">
                  Technical Architecture &amp; Markdown Notes
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  name="detailed_markdown"
                  value={formData.detailed_markdown}
                  onChange={handleChange}
                  placeholder="### Architecture Highlights&#10;- Sub-second latency using connection pools&#10;- Event-driven messaging with Kafka"
                  className="form-control-cyber font-monospace"
                />
              </Form.Group>
            </Col>

            <Col xs={12}>
              <Form.Check
                type="checkbox"
                id="isFeaturedCheck"
                name="is_featured"
                checked={formData.is_featured}
                onChange={handleChange}
                label="Pin as Featured Project on Top of Landing Page"
                className="text-info fw-medium"
              />
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer className="modal-footer-cyber">
          <Button variant="secondary" onClick={onHide}>
            Cancel
          </Button>
          <Button type="submit" disabled={loading} className="btn-cyber">
            {loading ? (
              <>
                <Spinner as="span" animation="border" size="sm" className="me-2" />
                Saving...
              </>
            ) : projectToEdit ? (
              'Save Changes'
            ) : (
              'Create Project'
            )}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

