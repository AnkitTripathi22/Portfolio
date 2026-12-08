'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Container, Row, Col, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { api, authStorage } from '@/utils/api';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    // If already logged in, redirect to admin
    if (authStorage.getToken()) {
      router.replace('/admin');
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const data = await api.login(username, password);
      authStorage.setToken(data.access_token);
      authStorage.setUser({
        username: data.username,
        is_superuser: data.is_superuser,
      });
      router.push('/admin');
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center py-5">
      <Container>
        <Row className="justify-content-center">
          <Col xs={11} sm={8} md={6} lg={4}>
            <div className="text-center mb-4">
              <Link href="/" className="text-decoration-none">
                <span className="p-2 px-3 rounded bg-dark border border-secondary text-primary font-monospace fs-4">
                  &lt;/&gt;
                </span>
              </Link>
              <h3 className="fw-bold text-white mt-3">Admin Gateway</h3>
              <p className="text-secondary small">
                Authenticate to access the Portfolio &amp; Analytics Dashboard
              </p>
            </div>

            <div className="glass-card p-4 p-md-4">
              {errorMsg && (
                <Alert variant="danger" dismissible onClose={() => setErrorMsg('')} className="py-2 small">
                  {errorMsg}
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="loginUsername">
                  <Form.Label className="text-light small fw-medium">Username</Form.Label>
                  <Form.Control
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter admin username"
                    className="form-control-cyber"
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="loginPassword">
                  <Form.Label className="text-light small fw-medium">Password</Form.Label>
                  <Form.Control
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="form-control-cyber"
                  />
                </Form.Group>

                <Button
                  type="submit"
                  disabled={loading}
                  className="btn-cyber w-100 py-2 d-flex align-items-center justify-content-center gap-2 mb-3"
                >
                  {loading ? (
                    <>
                      <Spinner as="span" animation="border" size="sm" />
                      <span>Verifying Credentials...</span>
                    </>
                  ) : (
                    <>
                      <i className="bi bi-shield-lock-fill"></i>
                      <span>Authenticate</span>
                    </>
                  )}
                </Button>
              </Form>

              <div className="text-center mt-4">
                <Link href="/" className="text-secondary hover-white small text-decoration-none">
                  <i className="bi bi-arrow-left me-1"></i> Return to Portfolio
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

