import {
  Project,
  ProjectInput,
  Message,
  MessageInput,
  AnalyticsRecord,
  AnalyticsSummary,
  TokenResponse,
  User,
} from '@/types';

// Browser calls same-origin /api/* which is proxied by Next.js server to backend
const API_BASE =
  typeof window !== 'undefined'
    ? ''
    : (process.env.BACKEND_API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(
        /\/+$/,
        ''
      );

export const authStorage = {
  getToken: (): string | null => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  },
  setToken: (token: string): void => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
    }
  },
  removeToken: (): void => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  },
  getUser: (): { username: string; is_superuser: boolean } | null => {
    if (typeof window !== 'undefined') {
      const u = localStorage.getItem('user');
      return u ? JSON.parse(u) : null;
    }
    return null;
  },
  setUser: (user: { username: string; is_superuser: boolean }): void => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('user', JSON.stringify(user));
    }
  },
};

const getHeaders = (token?: string | null, isJson = true): Record<string, string> => {
  const headers: Record<string, string> = {};
  if (isJson) {
    headers['Content-Type'] = 'application/json';
  }
  const authToken = token || authStorage.getToken();
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }
  return headers;
};

export const api = {
  // Public Project APIs
  getProjects: async (category = 'all', isFeatured: boolean | null = null): Promise<Project[]> => {
    let url = `${API_BASE}/api/projects?`;
    if (category && category.toLowerCase() !== 'all') {
      url += `category=${encodeURIComponent(category)}&`;
    }
    if (isFeatured !== null) {
      url += `is_featured=${isFeatured}&`;
    }
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch projects: ${res.statusText}`);
    return res.json();
  },

  getProjectById: async (id: number): Promise<Project> => {
    const res = await fetch(`${API_BASE}/api/projects/${id}`);
    if (!res.ok) throw new Error('Project not found');
    return res.json();
  },

  // Public Contact Form API
  sendMessage: async (data: MessageInput): Promise<Message> => {
    const res = await fetch(`${API_BASE}/api/messages`, {
      method: 'POST',
      headers: getHeaders(null, true),
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to send message');
    }
    return res.json();
  },

  // Public Analytics Tracker API
  trackPageView: async (pageName = 'home'): Promise<AnalyticsRecord | null> => {
    try {
      const res = await fetch(`${API_BASE}/api/analytics`, {
        method: 'POST',
        headers: getHeaders(null, true),
        body: JSON.stringify({ page_name: pageName }),
      });
      return await res.json();
    } catch (e: any) {
      console.warn('Analytics tracking skipped:', e.message);
      return null;
    }
  },

  // Auth API
  login: async (username: string, password: string): Promise<TokenResponse> => {
    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      const fallbackMsg =
        res.status === 401
          ? 'Invalid username or password'
          : `Authentication service error (HTTP ${res.status})`;
      throw new Error(err.detail || fallbackMsg);
    }
    return res.json();
  },

  getCurrentUser: async (token?: string): Promise<User> => {
    const res = await fetch(`${API_BASE}/api/auth/me`, {
      headers: getHeaders(token),
    });
    if (!res.ok) throw new Error('Unauthorized');
    return res.json();
  },

  // Admin APIs
  getAdminSummary: async (token?: string): Promise<AnalyticsSummary> => {
    const res = await fetch(`${API_BASE}/api/analytics/summary`, {
      headers: getHeaders(token),
    });
    if (!res.ok) throw new Error('Failed to load admin analytics summary');
    return res.json();
  },

  getAdminMessages: async (token?: string): Promise<Message[]> => {
    const res = await fetch(`${API_BASE}/api/messages`, {
      headers: getHeaders(token),
    });
    if (!res.ok) throw new Error('Failed to load messages');
    return res.json();
  },

  toggleMessageRead: async (id: number, isRead: boolean, token?: string): Promise<Message> => {
    const res = await fetch(`${API_BASE}/api/messages/${id}/read`, {
      method: 'PATCH',
      headers: getHeaders(token),
      body: JSON.stringify({ is_read: isRead }),
    });
    if (!res.ok) throw new Error('Failed to update message status');
    return res.json();
  },

  deleteMessage: async (id: number, token?: string): Promise<{ message: string; id: number }> => {
    const res = await fetch(`${API_BASE}/api/messages/${id}`, {
      method: 'DELETE',
      headers: getHeaders(token),
    });
    if (!res.ok) throw new Error('Failed to delete message');
    return res.json();
  },

  createProject: async (projectData: ProjectInput, token?: string): Promise<Project> => {
    const res = await fetch(`${API_BASE}/api/projects`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(projectData),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to create project');
    }
    return res.json();
  },

  updateProject: async (id: number, projectData: Partial<ProjectInput>, token?: string): Promise<Project> => {
    const res = await fetch(`${API_BASE}/api/projects/${id}`, {
      method: 'PUT',
      headers: getHeaders(token),
      body: JSON.stringify(projectData),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to update project');
    }
    return res.json();
  },

  deleteProject: async (id: number, token?: string): Promise<{ message: string; id: number }> => {
    const res = await fetch(`${API_BASE}/api/projects/${id}`, {
      method: 'DELETE',
      headers: getHeaders(token),
    });
    if (!res.ok) throw new Error('Failed to delete project');
    return res.json();
  },
};

