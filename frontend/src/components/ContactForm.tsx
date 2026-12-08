'use client';

import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert, Spinner, Badge } from 'react-bootstrap';
import { api } from '@/utils/api';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    body: '',
  });
  const [validated, setValidated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alertInfo, setAlertInfo] = useState<{ show: boolean; type: string; message: string }>({
    show: false,
    type: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    setValidated(true);
    setLoading(true);
    setAlertInfo({ show: false, type: '', message: '' });

    try {
      await api.sendMessage(formData);
      setAlertInfo({
        show: true,
        type: 'success',
        message: '🚀 Message delivered successfully! Check server console for notification log.',
      });
      setFormData({ name: '', email: '', subject: '', body: '' });
      setValidated(false);
    } catch (err: any) {
      setAlertInfo({
        show: true,
        type: 'danger',
        message: err.message || 'Failed to send message. Please verify backend connection.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-5 bg-dark bg-opacity-25">
      <Container>
        <div className="text-center mb-5">
          <Badge bg="secondary" className="px-3 py-2 text-uppercase mb-2">
            Get In Touch
          </Badge>
          <h2 className="display-6 fw-bold text-white">Let&apos;s Connect &amp; Collaborate</h2>
          <p className="text-secondary max-w-600 mx-auto">
            Have a project in mind, an engineering role opening, or want to discuss system architectures?
            Drop a message below.
          </p>
        </div>

        <Row className="justify-content-center">
          <Col lg={8}>
            <div className="glass-card p-4 p-md-5">
              {alertInfo.show && (
                <Alert
                  variant={alertInfo.type}
                  dismissible
                  onClose={() => setAlertInfo({ ...alertInfo, show: false })}
                  className="mb-4"
                >
                  {alertInfo.message}
                </Alert>
              )}

              <Form noValidate validated={validated} onSubmit={handleSubmit}>
                <Row className="g-3">
                  <Col md={6}>
                    <Form.Group controlId="contactName">
                      <Form.Label className="text-light small fw-medium">Your Name</Form.Label>
                      <Form.Control
                        required
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. John Doe"
                        className="form-control-cyber"
                      />
                      <Form.Control.Feedback type="invalid">
                        Please provide your name.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="contactEmail">
                      <Form.Label className="text-light small fw-medium">Your Email</Form.Label>
                      <Form.Control
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="form-control-cyber"
                      />
                      <Form.Control.Feedback type="invalid">
                        Please provide a valid email address.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group controlId="contactSubject">
                      <Form.Label className="text-light small fw-medium">Subject</Form.Label>
                      <Form.Control
                        required
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Project Discussion / Full-Stack Role / Architecture Inquiry"
                        className="form-control-cyber"
                      />
                      <Form.Control.Feedback type="invalid">
                        Please provide a subject.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group controlId="contactBody">
                      <Form.Label className="text-light small fw-medium">Message</Form.Label>
                      <Form.Control
                        required
                        as="textarea"
                        rows={5}
                        name="body"
                        value={formData.body}
                        onChange={handleChange}
                        placeholder="Share technical requirements, project timelines, or opportunity details..."
                        className="form-control-cyber"
                      />
                      <Form.Control.Feedback type="invalid">
                        Please provide your message.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col xs={12} className="text-end mt-4">
                    <Button
                      type="submit"
                      disabled={loading}
                      className="btn-cyber w-100 py-3 d-flex align-items-center justify-content-center gap-2"
                    >
                      {loading ? (
                        <>
                          <Spinner as="span" animation="border" size="sm" role="status" />
                          <span>Dispatching Message...</span>
                        </>
                      ) : (
                        <>
                          <i className="bi bi-send-fill"></i>
                          <span>Send Secure Message</span>
                        </>
                      )}
                    </Button>
                  </Col>
                </Row>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

