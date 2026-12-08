'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Container,
  Row,
  Col,
  Table,
  Button,
  Badge,
  Spinner,
  Alert,
  Tab,
  Tabs,
} from 'react-bootstrap';
import { api, authStorage } from '@/utils/api';
import { Project, Message, AnalyticsSummary } from '@/types';
import ProjectModalForm from '@/components/Admin/ProjectModalForm';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [alert, setAlert] = useState<{ show: boolean; message: string; variant: string }>({
    show: false,
    message: '',
    variant: 'success',
  });

  const loadData = useCallback(
    async (authToken: string) => {
      try {
        setLoading(true);
        const [sumData, projData, msgData] = await Promise.all([
          api.getAdminSummary(authToken),
          api.getProjects('all'),
          api.getAdminMessages(authToken),
        ]);
        setSummary(sumData);
        setProjects(projData);
        setMessages(msgData);
      } catch (err: any) {
        console.error(err);
        if (err.message.includes('401') || err.message.includes('Unauthorized')) {
          authStorage.removeToken();
          router.replace('/login');
        } else {
          setAlert({
            show: true,
            message: err.message || 'Error loading dashboard records.',
            variant: 'danger',
          });
        }
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  useEffect(() => {
    const storedToken = authStorage.getToken();
    if (!storedToken) {
      router.replace('/login');
      return;
    }
    setToken(storedToken);
    loadData(storedToken);
  }, [router, loadData]);

  const handleLogout = () => {
    authStorage.removeToken();
    router.replace('/login');
  };

  const handleToggleMessageRead = async (id: number, currentStatus: boolean) => {
    if (!token) return;
    try {
      await api.toggleMessageRead(id, !currentStatus, token);
      loadData(token);
      setAlert({
        show: true,
        message: `Message status updated to ${!currentStatus ? 'Read' : 'Unread'}.`,
        variant: 'info',
      });
    } catch (err: any) {
      setAlert({ show: true, message: err.message, variant: 'danger' });
    }
  };

  const handleDeleteMessage = async (id: number) => {
    if (!token) return;
    if (!window.confirm('Are you sure you want to delete this inquiry message?')) return;
    try {
      await api.deleteMessage(id, token);
      loadData(token);
      setAlert({ show: true, message: 'Message deleted successfully.', variant: 'success' });
    } catch (err: any) {
      setAlert({ show: true, message: err.message, variant: 'danger' });
    }
  };

  const handleDeleteProject = async (id: number) => {
    if (!token) return;
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await api.deleteProject(id, token);
      loadData(token);
      setAlert({ show: true, message: 'Project deleted successfully.', variant: 'success' });
    } catch (err: any) {
      setAlert({ show: true, message: err.message, variant: 'danger' });
    }
  };

  const handleOpenEditProject = (project: Project) => {
    setSelectedProject(project);
    setShowProjectModal(true);
  };

  const handleOpenCreateProject = () => {
    setSelectedProject(null);
    setShowProjectModal(true);
  };

  return (
    <div className="min-vh-100 bg-primary-dark text-light pb-5">
      {/* Top Navbar */}
      <nav className="glass-nav py-3 px-4 mb-4 border-bottom border-secondary border-opacity-25">
        <Container fluid className="d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-3">
            <Link href="/" className="text-decoration-none">
              <span className="p-1 px-2 rounded bg-dark border border-secondary text-primary font-monospace fw-bold">
                &lt;/&gt;
              </span>
            </Link>
            <h4 className="fw-bold text-white mb-0">Portfolio Command Center</h4>
            <Badge bg="success" className="d-none d-md-inline-block">
              JWT Authenticated
            </Badge>
          </div>
          <div className="d-flex align-items-center gap-3">
            <Link href="/" className="btn btn-sm btn-cyber-outline">
              <i className="bi bi-eye me-1"></i> View Live Site
            </Link>
            <Button variant="outline-danger" size="sm" onClick={handleLogout}>
              <i className="bi bi-box-arrow-right me-1"></i> Logout
            </Button>
          </div>
        </Container>
      </nav>

      <Container fluid className="px-4">
        {alert.show && (
          <Alert
            variant={alert.variant}
            dismissible
            onClose={() => setAlert({ ...alert, show: false })}
            className="py-2 small mb-4"
          >
            {alert.message}
          </Alert>
        )}

        {/* Metric KPIs */}
        <Row className="g-4 mb-4">
          <Col sm={6} lg={3}>
            <div className="glass-card p-3 d-flex align-items-center gap-3">
              <div className="p-3 rounded-circle bg-info bg-opacity-10 text-info">
                <i className="bi bi-graph-up-arrow fs-3"></i>
              </div>
              <div>
                <div className="text-secondary small fw-medium">Total Page Views</div>
                <h3 className="fw-bold text-white mb-0">{summary ? summary.total_views : '--'}</h3>
              </div>
            </div>
          </Col>

          <Col sm={6} lg={3}>
            <div className="glass-card p-3 d-flex align-items-center gap-3">
              <div className="p-3 rounded-circle bg-primary bg-opacity-10 text-primary">
                <i className="bi bi-folder-check fs-3"></i>
              </div>
              <div>
                <div className="text-secondary small fw-medium">Active Projects</div>
                <h3 className="fw-bold text-white mb-0">
                  {summary ? summary.total_projects : projects.length}
                </h3>
              </div>
            </div>
          </Col>

          <Col sm={6} lg={3}>
            <div className="glass-card p-3 d-flex align-items-center gap-3">
              <div className="p-3 rounded-circle bg-success bg-opacity-10 text-success">
                <i className="bi bi-chat-left-dots-fill fs-3"></i>
              </div>
              <div>
                <div className="text-secondary small fw-medium">Total Inquiries</div>
                <h3 className="fw-bold text-white mb-0">
                  {summary ? summary.total_messages : messages.length}
                </h3>
              </div>
            </div>
          </Col>

          <Col sm={6} lg={3}>
            <div className="glass-card p-3 d-flex align-items-center gap-3">
              <div className="p-3 rounded-circle bg-warning bg-opacity-10 text-warning">
                <i className="bi bi-envelope-exclamation-fill fs-3"></i>
              </div>
              <div>
                <div className="text-secondary small fw-medium">Unread Inquiries</div>
                <h3 className="fw-bold text-white mb-0">
                  {summary
                    ? summary.unread_messages
                    : messages.filter((m) => !m.is_read).length}
                </h3>
              </div>
            </div>
          </Col>
        </Row>

        {/* Tabbed Management View */}
        <div className="glass-card p-4">
          <Tabs
            defaultActiveKey="projects"
            id="admin-tabs"
            className="mb-4 border-secondary border-opacity-25"
          >
            {/* Tab 1: Project Management */}
            <Tab
              eventKey="projects"
              title={
                <span>
                  <i className="bi bi-code-slash me-2"></i>Projects ({projects.length})
                </span>
              }
            >
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="text-white fw-bold mb-0">All Portfolio Projects</h5>
                <Button className="btn-cyber btn-sm" onClick={handleOpenCreateProject}>
                  <i className="bi bi-plus-lg me-1"></i> Add New Project
                </Button>
              </div>

              {loading ? (
                <div className="text-center py-5">
                  <Spinner animation="border" variant="info" />
                </div>
              ) : (
                <div className="table-responsive">
                  <Table hover className="table-cyber align-middle">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Tech Stack</th>
                        <th>Featured</th>
                        <th>Created At</th>
                        <th className="text-end">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {projects.map((proj) => (
                        <tr key={proj.id}>
                          <td className="font-monospace text-muted">#{proj.id}</td>
                          <td className="fw-semibold text-white">{proj.title}</td>
                          <td>
                            <Badge bg="dark" className="border border-secondary text-info">
                              {proj.category}
                            </Badge>
                          </td>
                          <td>
                            <div className="d-flex flex-wrap gap-1">
                              {proj.tech_stack?.slice(0, 3).map((t, idx) => (
                                <span
                                  key={idx}
                                  className="badge bg-secondary bg-opacity-25 text-light small"
                                >
                                  {t}
                                </span>
                              ))}
                              {proj.tech_stack?.length > 3 && (
                                <span className="badge bg-secondary bg-opacity-25 text-muted small">
                                  +{proj.tech_stack.length - 3}
                                </span>
                              )}
                            </div>
                          </td>
                          <td>
                            {proj.is_featured ? (
                              <Badge bg="warning" text="dark">
                                Featured
                              </Badge>
                            ) : (
                              <span className="text-muted small">Standard</span>
                            )}
                          </td>
                          <td className="text-secondary small">
                            {new Date(proj.created_at).toLocaleDateString()}
                          </td>
                          <td className="text-end">
                            <Button
                              variant="outline-info"
                              size="sm"
                              className="me-2"
                              onClick={() => handleOpenEditProject(proj)}
                            >
                              <i className="bi bi-pencil"></i>
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => handleDeleteProject(proj.id)}
                            >
                              <i className="bi bi-trash"></i>
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              )}
            </Tab>

            {/* Tab 2: Contact Inquiries */}
            <Tab
              eventKey="messages"
              title={
                <span>
                  <i className="bi bi-inbox-fill me-2"></i>Contact Messages ({messages.length})
                </span>
              }
            >
              <h5 className="text-white fw-bold mb-3">Received Visitor Messages</h5>
              {loading ? (
                <div className="text-center py-5">
                  <Spinner animation="border" variant="info" />
                </div>
              ) : messages.length === 0 ? (
                <div className="text-center py-4 text-muted">No messages received yet.</div>
              ) : (
                <div className="table-responsive">
                  <Table hover className="table-cyber align-middle">
                    <thead>
                      <tr>
                        <th>Status</th>
                        <th>Sender</th>
                        <th>Subject</th>
                        <th>Message Body</th>
                        <th>Timestamp</th>
                        <th className="text-end">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {messages.map((msg) => (
                        <tr key={msg.id} className={msg.is_read ? 'opacity-75' : ''}>
                          <td>
                            {msg.is_read ? (
                              <Badge bg="secondary">Read</Badge>
                            ) : (
                              <Badge bg="success">New</Badge>
                            )}
                          </td>
                          <td>
                            <div className="fw-semibold text-white">{msg.name}</div>
                            <div className="text-muted small">{msg.email}</div>
                          </td>
                          <td className="fw-medium text-light">{msg.subject}</td>
                          <td className="text-secondary small" style={{ maxWidth: '320px' }}>
                            {msg.body}
                          </td>
                          <td className="text-muted small">
                            {new Date(msg.created_at).toLocaleString()}
                          </td>
                          <td className="text-end">
                            <Button
                              variant={msg.is_read ? 'outline-secondary' : 'outline-success'}
                              size="sm"
                              className="me-2"
                              onClick={() => handleToggleMessageRead(msg.id, msg.is_read)}
                              title={msg.is_read ? 'Mark as Unread' : 'Mark as Read'}
                            >
                              <i
                                className={`bi ${msg.is_read ? 'bi-envelope' : 'bi-envelope-open'}`}
                              ></i>
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => handleDeleteMessage(msg.id)}
                              title="Delete Message"
                            >
                              <i className="bi bi-trash"></i>
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              )}
            </Tab>

            {/* Tab 3: Analytics Breakdown */}
            <Tab
              eventKey="analytics"
              title={
                <span>
                  <i className="bi bi-bar-chart-fill me-2"></i>Analytics Telemetry
                </span>
              }
            >
              <h5 className="text-white fw-bold mb-3">Live Page View Telemetry</h5>
              <div className="table-responsive">
                <Table hover className="table-cyber">
                  <thead>
                    <tr>
                      <th>Page Key</th>
                      <th>Hit Count</th>
                      <th>Last Visited</th>
                    </tr>
                  </thead>
                  <tbody>
                    {summary?.page_breakdown?.map((page) => (
                      <tr key={page.id}>
                        <td>
                          <span className="font-monospace text-info">/{page.page_name}</span>
                        </td>
                        <td className="fw-bold text-white">{page.view_count} views</td>
                        <td className="text-muted small">
                          {new Date(page.last_updated).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Tab>
          </Tabs>
        </div>
      </Container>

      {/* Project Form Modal */}
      <ProjectModalForm
        show={showProjectModal}
        onHide={() => setShowProjectModal(false)}
        projectToEdit={selectedProject}
        onSuccess={() => {
          if (token) loadData(token);
          setAlert({
            show: true,
            message: `Project ${selectedProject ? 'updated' : 'created'} successfully!`,
            variant: 'success',
          });
        }}
      />
    </div>
  );
}

