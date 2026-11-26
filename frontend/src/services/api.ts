import { ResumeContent, AnalysisResult, ImprovedContent, User, DashboardStats } from '../types/resume';

const API_BASE = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:8000/api'
  : '/api';

export function getAuthToken(): string | null {
  return localStorage.getItem('ai_resume_auth_token');
}

export function setAuthToken(token: string) {
  localStorage.setItem('ai_resume_auth_token', token);
}

export function removeAuthToken() {
  localStorage.removeItem('ai_resume_auth_token');
}

export function getOpenAiKey(): string {
  return localStorage.getItem('ai_resume_openai_key') || '';
}

export function setOpenAiKey(key: string) {
  localStorage.setItem('ai_resume_openai_key', key);
}

function getHeaders(isFormData = false): HeadersInit {
  const headers: Record<string, string> = {};
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }
  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  const openAiKey = getOpenAiKey();
  if (openAiKey) {
    headers['x-openai-key'] = openAiKey;
  }
  return headers;
}

export const api = {
  // Auth
  async register(name: string, email: string, password: string): Promise<{ access_token: string; user: User }> {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ name, email, password }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: 'Registration failed' }));
      throw new Error(err.detail || 'Registration failed');
    }
    return res.json();
  },

  async login(email: string, password: string): Promise<{ access_token: string; user: User }> {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: 'Invalid credentials' }));
      throw new Error(err.detail || 'Invalid credentials');
    }
    return res.json();
  },

  async demoLogin(persona = 'fresher'): Promise<{ access_token: string; user: User }> {
    const res = await fetch(`${API_BASE}/auth/demo-login?persona=${persona}`, {
      method: 'POST',
      headers: getHeaders(),
    });
    if (!res.ok) throw new Error('Demo login failed');
    return res.json();
  },

  async getMe(): Promise<User> {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: getHeaders(),
    });
    if (!res.ok) throw new Error('Failed to fetch user');
    return res.json();
  },

  // Samples
  async getSamples(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/resume/samples`);
    if (!res.ok) throw new Error('Failed to load sample resumes');
    const data = await res.json();
    return data.samples || [];
  },

  // Upload
  async uploadResume(file: File, targetJob = ''): Promise<{
    resume_id: string;
    filename: string;
    target_job: string;
    raw_text: string;
    content: ResumeContent;
  }> {
    const formData = new FormData();
    formData.append('file', file);
    if (targetJob) {
      formData.append('target_job', targetJob);
    }
    const res = await fetch(`${API_BASE}/resume/upload`, {
      method: 'POST',
      headers: getHeaders(true),
      body: formData,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: 'Upload failed' }));
      throw new Error(err.detail || 'Upload failed');
    }
    return res.json();
  },

  // AI Analysis
  async analyzeResume(
    resumeId: string,
    content: ResumeContent,
    rawText = '',
    targetJob = ''
  ): Promise<AnalysisResult> {
    const res = await fetch(`${API_BASE}/resume/analyze`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        resume_id: resumeId,
        resume_content: content,
        raw_text: rawText,
        target_job_description: targetJob,
      }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: 'Analysis failed' }));
      throw new Error(err.detail || 'Analysis failed');
    }
    return res.json();
  },

  // AI Improvement
  async improveResume(content: ResumeContent, targetJob = ''): Promise<ImprovedContent> {
    const res = await fetch(`${API_BASE}/resume/improve`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        resume_content: content,
        target_job_description: targetJob,
      }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: 'AI improvement failed' }));
      throw new Error(err.detail || 'AI improvement failed');
    }
    return res.json();
  },

  // Save
  async saveResume(payload: {
    resume_id?: string;
    title?: string;
    content: ResumeContent;
    target_job?: string;
    template?: string;
    score?: number;
  }): Promise<{ status: string; resume_id: string }> {
    const res = await fetch(`${API_BASE}/resume/save`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to save resume');
    return res.json();
  },

  // History & Stats
  async getHistory(): Promise<{ analyses: any[]; saved_resumes: any[] }> {
    const res = await fetch(`${API_BASE}/resume/history`, {
      headers: getHeaders(),
    });
    if (!res.ok) throw new Error('Failed to fetch history');
    return res.json();
  },

  async getDashboardStats(): Promise<DashboardStats> {
    const res = await fetch(`${API_BASE}/resume/stats`, {
      headers: getHeaders(),
    });
    if (!res.ok) throw new Error('Failed to fetch dashboard stats');
    return res.json();
  },

  // Exports
  async exportDocx(content: ResumeContent, template = 'modern_professional', color = '#0284C7'): Promise<Blob> {
    const res = await fetch(`${API_BASE}/resume/export-docx`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        template,
        resume_content: content,
        color_theme: color,
      }),
    });
    if (!res.ok) throw new Error('DOCX export failed');
    return res.blob();
  },

  async exportPdf(content: ResumeContent, template = 'modern_professional', color = '#0284C7'): Promise<Blob> {
    const res = await fetch(`${API_BASE}/resume/export-pdf`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        template,
        resume_content: content,
        color_theme: color,
      }),
    });
    if (!res.ok) throw new Error('PDF export failed');
    return res.blob();
  },
};
