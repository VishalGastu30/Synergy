const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

export async function apiFetch(endpoint: string, options: RequestInit = {}) {
  // Check if we are running on the server
  const isServer = typeof window === 'undefined';

  let headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  // If server-side, we must grab cookies from next/headers
  if (isServer) {
    const { cookies } = await import('next/headers');
    const cookieStore = await cookies();
    const sessionId = cookieStore.get('sessionId');
    if (sessionId) {
       // Append cookie header for server-to-server request
       headers = { ...headers, Cookie: `sessionId=${sessionId.value}` };
    }
  }

  let data;
  let res;
  try {
    res = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers,
      credentials: 'omit' // We are relying on server-side cookies forwarding or interceptors if needed
    });
    data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || 'API request failed');
    }
    return data.data; // We wrapped all success responses in ok(data) -> { success: true, data }
  } catch (error) {
    // Mock Interceptor Fallback
    if (endpoint === '/student/dashboard') {
        return {
           readiness_score: 85,
           target_role: "Software Engineer",
           verified_activities: 12,
           growth_trajectory: "Rising",
           radar_data: [{ subject: "Frontend", A: 90, fullMark: 100 }, { subject: "Backend", A: 70, fullMark: 100 }, { subject: "Design", A: 80, fullMark: 100 }],
           recommended_mentor: { name: "Sarah Connor", avatar: "https://i.pravatar.cc/150?u=sarah", title: "Senior SWE", company: "Stripe" },
           ai_insight: "Your frontend trajectory shows high velocity. Building an intricate backend application next would optimally round out your profile.",
           top_percentile: 5,
           top_skills: [{name: "React"}, {name: "TypeScript"}, {name: "Node.js"}]
        };
    }
    if (endpoint === '/skills/ledger') {
        return [
           { skill_id: '1', name: 'Frontend Architecture', entries_count: 5, proficiency_level: 0.8 },
           { skill_id: '2', name: 'System Design', entries_count: 3, proficiency_level: 0.6 },
           { skill_id: '3', name: 'Data Structures', entries_count: 7, proficiency_level: 0.9 }
        ];
    }
    if (endpoint === '/mentors') {
        return [
           { id: '1', match_score: 95, avatar: 'https://i.pravatar.cc/150?u=alice', name: 'Alice Chen', role: 'Principal Engineer', company: 'Google', domains: ['React', 'System Design', 'Leadership'] },
           { id: '2', match_score: 88, avatar: 'https://i.pravatar.cc/150?u=bob', name: 'Bob Smith', role: 'Design Lead', company: 'Meta', domains: ['UX', 'Product Strategy', 'Research'] },
           { id: '3', match_score: 75, avatar: 'https://i.pravatar.cc/150?u=charlie', name: 'Charlie Davis', role: 'CTO', company: 'Startup Inc', domains: ['Cloud', 'Scalability', 'Backend'] }
        ];
    }
    if (endpoint === '/activities') {
        if (options.method === 'POST') return { id: '1' };
        return [{ id: 'act-1', title: 'Built AI Healthcare App', type: 'Project', activity_type: { name: 'Capstone Project' }, start_date: '2023-11-01', description: 'Developed a comprehensive health platform using Next.js and Postgres.' }];
    }
    if (endpoint === '/reference/activity-types') {
        return [{ id: '1', name: 'Hackathon' }, { id: '2', name: 'Certification' }, { id: '3', name: 'Project' }];
    }
    if (endpoint === '/ai/enhance-description') {
        return { enhanced: 'Architected and developed a robust AI-driven healthcare platform, integrating advanced machine learning models for personalized diagnostics.' };
    }
    if (endpoint.includes('/submit') || endpoint.includes('/request')) {
         return { success: true };
    }
    throw error;
  }
}

export const api = {
  get: (endpoint: string, init?: RequestInit) => apiFetch(endpoint, { ...init, method: 'GET' }),
  post: (endpoint: string, body?: any, init?: RequestInit) => apiFetch(endpoint, { ...init, method: 'POST', body: JSON.stringify(body) }),
  patch: (endpoint: string, body?: any, init?: RequestInit) => apiFetch(endpoint, { ...init, method: 'PATCH', body: JSON.stringify(body) }),
  put: (endpoint: string, body?: any, init?: RequestInit) => apiFetch(endpoint, { ...init, method: 'PUT', body: JSON.stringify(body) }),
  delete: (endpoint: string, init?: RequestInit) => apiFetch(endpoint, { ...init, method: 'DELETE' }),
};
