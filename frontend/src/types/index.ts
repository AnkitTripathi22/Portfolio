export interface Project {
  id: number;
  title: string;
  description: string;
  detailed_markdown?: string | null;
  image_url?: string | null;
  live_link?: string | null;
  github_link?: string | null;
  tech_stack: string[];
  category: string;
  is_featured: boolean;
  created_at: string;
  updated_at?: string;
}

export interface ProjectInput {
  title: string;
  description: string;
  detailed_markdown?: string | null;
  image_url?: string | null;
  live_link?: string | null;
  github_link?: string | null;
  tech_stack: string[];
  category: string;
  is_featured: boolean;
}

export interface Message {
  id: number;
  name: string;
  email: string;
  subject: string;
  body: string;
  is_read: boolean;
  created_at: string;
}

export interface MessageInput {
  name: string;
  email: string;
  subject: string;
  body: string;
}

export interface AnalyticsRecord {
  id: number;
  page_name: string;
  view_count: number;
  last_updated: string;
}

export interface AnalyticsSummary {
  total_views: number;
  total_projects: number;
  total_messages: number;
  unread_messages: number;
  page_breakdown: AnalyticsRecord[];
}

export interface User {
  id: number;
  username: string;
  email: string;
  is_active: boolean;
  is_superuser: boolean;
  created_at: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  username: string;
  is_superuser: boolean;
}

