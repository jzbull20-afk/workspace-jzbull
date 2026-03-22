import { useState, useEffect, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// API Helper
async function apiRequest<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(endpoint, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(error.error || 'Request failed');
  }
  
  return response.json();
}

// Auth Hook
export function useAuth() {
  const queryClient = useQueryClient();
  
  const { data: user, isLoading } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: () => apiRequest<{ user: any }>('/api/auth/me').then(r => r.user),
    retry: false,
  });
  
  const login = useMutation({
    mutationFn: (credentials: { email: string; password: string }) =>
      apiRequest('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auth'] });
    },
  });
  
  const register = useMutation({
    mutationFn: (data: { email: string; password: string; name: string; businessName?: string }) =>
      apiRequest('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auth'] });
    },
  });
  
  const logout = useMutation({
    mutationFn: () => apiRequest('/api/auth/logout', { method: 'POST' }),
    onSuccess: () => {
      queryClient.clear();
    },
  });
  
  return {
    user,
    isLoading,
    login: login.mutate,
    register: register.mutate,
    logout: logout.mutate,
    isLoggingIn: login.isPending,
    isRegistering: register.isPending,
  };
}

// Clients Hook
export function useClients() {
  const queryClient = useQueryClient();
  
  const { data: clients = [], isLoading } = useQuery({
    queryKey: ['clients'],
    queryFn: () => apiRequest<{ clients: any[] }>('/api/clients').then(r => r.clients),
  });
  
  const create = useMutation({
    mutationFn: (client: any) =>
      apiRequest('/api/clients', {
        method: 'POST',
        body: JSON.stringify(client),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
    },
  });
  
  const update = useMutation({
    mutationFn: ({ id, ...data }: any) =>
      apiRequest(`/api/clients/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
    },
  });
  
  const remove = useMutation({
    mutationFn: (id: string) =>
      apiRequest(`/api/clients/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    },
  });
  
  return {
    clients,
    isLoading,
    create: create.mutate,
    update: update.mutate,
    remove: remove.mutate,
  };
}

// Sessions Hook
export function useSessions(filters?: { startDate?: Date; endDate?: Date }) {
  const queryClient = useQueryClient();
  
  const params = new URLSearchParams();
  if (filters?.startDate) params.set('start', filters.startDate.toISOString());
  if (filters?.endDate) params.set('end', filters.endDate.toISOString());
  
  const { data: sessions = [], isLoading } = useQuery({
    queryKey: ['sessions', filters],
    queryFn: () =>
      apiRequest<{ sessions: any[] }>(`/api/sessions?${params}`).then(r => r.sessions),
  });
  
  const create = useMutation({
    mutationFn: (session: any) =>
      apiRequest('/api/sessions', {
        method: 'POST',
        body: JSON.stringify(session),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sessions'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
    },
  });
  
  const update = useMutation({
    mutationFn: ({ id, ...data }: any) =>
      apiRequest(`/api/sessions/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sessions'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
    },
  });
  
  const remove = useMutation({
    mutationFn: (id: string) =>
      apiRequest(`/api/sessions/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sessions'] });
    },
  });
  
  return {
    sessions,
    isLoading,
    create: create.mutate,
    update: update.mutate,
    remove: remove.mutate,
  };
}

// Statistics Hook
export function useStatistics(monthYear?: string) {
  const month = monthYear || new Date().toISOString().slice(0, 7);
  
  const { data: stats, isLoading } = useQuery({
    queryKey: ['stats', month],
    queryFn: () =>
      apiRequest<any>(`/api/stats?month=${month}`),
  });
  
  return { stats, isLoading };
}

// Projects Hook
export function useProjects() {
  const queryClient = useQueryClient();
  
  const { data: projects = [], isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: () => apiRequest<{ projects: any[] }>('/api/projects').then(r => r.projects),
  });
  
  const create = useMutation({
    mutationFn: (project: any) =>
      apiRequest('/api/projects', {
        method: 'POST',
        body: JSON.stringify(project),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
  
  const remove = useMutation({
    mutationFn: (id: string) =>
      apiRequest(`/api/projects/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
  
  return {
    projects,
    isLoading,
    create: create.mutate,
    remove: remove.mutate,
  };
}

// Notes Hook
export function useNotes(projectId?: string) {
  const queryClient = useQueryClient();
  
  const params = projectId ? `?projectId=${projectId}` : '';
  
  const { data: notes = [], isLoading } = useQuery({
    queryKey: ['notes', projectId],
    queryFn: () =>
      apiRequest<{ notes: any[] }>(`/api/notes${params}`).then(r => r.notes),
  });
  
  const create = useMutation({
    mutationFn: (note: any) =>
      apiRequest('/api/notes', {
        method: 'POST',
        body: JSON.stringify(note),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });
  
  const update = useMutation({
    mutationFn: ({ id, ...data }: any) =>
      apiRequest(`/api/notes/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });
  
  const remove = useMutation({
    mutationFn: (id: string) =>
      apiRequest(`/api/notes/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });
  
  return {
    notes,
    isLoading,
    create: create.mutate,
    update: update.mutate,
    remove: remove.mutate,
  };
}

// Voice Notes Hook
export function useVoiceNotes() {
  const queryClient = useQueryClient();
  
  const { data: voiceNotes = [], isLoading } = useQuery({
    queryKey: ['voiceNotes'],
    queryFn: () =>
      apiRequest<{ voiceNotes: any[] }>('/api/voice').then(r => r.voiceNotes),
  });
  
  const process = useMutation({
    mutationFn: (audio: Blob) => {
      const formData = new FormData();
      formData.append('audio', audio);
      return fetch('/api/voice', {
        method: 'POST',
        body: formData,
      }).then(r => r.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['voiceNotes'] });
      queryClient.invalidateQueries({ queryKey: ['sessions'] });
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    },
  });
  
  return {
    voiceNotes,
    isLoading,
    process: process.mutate,
    isProcessing: process.isPending,
  };
}

// Timer Hook
export function useTimer() {
  const [isRunning, setIsRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [startTime, setStartTime] = useState<Date | null>(null);
  
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [isRunning]);
  
  const start = useCallback(() => {
    setIsRunning(true);
    setStartTime(new Date());
    setSeconds(0);
  }, []);
  
  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);
  
  const stop = useCallback(() => {
    setIsRunning(false);
    const duration = seconds;
    setSeconds(0);
    setStartTime(null);
    return duration;
  }, [seconds]);
  
  const formatTime = useCallback((totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  }, []);
  
  return {
    isRunning,
    seconds,
    startTime,
    start,
    pause,
    stop,
    formatTime,
    formattedTime: formatTime(seconds),
  };
}

// Upload Hook
export function useUpload() {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const upload = async (file: File, type: 'logo' | 'photo' = 'photo'): Promise<string> => {
    setIsUploading(true);
    setProgress(0);
    
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', type);
      
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) throw new Error('Upload failed');
      
      const data = await response.json();
      setProgress(100);
      return data.url;
    } finally {
      setIsUploading(false);
      setProgress(0);
    }
  };
  
  return { upload, isUploading, progress };
}
