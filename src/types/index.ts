// OKUME VZ - Types

export type BusinessType = 'fotografo' | 'abogado' | 'estudiante' | 'restaurante' | 'electricista' | 'personal';

export interface BusinessConfig {
  id: BusinessType;
  label: string;
  terms: {
    client: string;
    session: string;
    sessions: string;
    appointment: string;
    service: string;
    price: string;
  };
  home: {
    showGallery: boolean;
    galleryTitle: string | null;
    enableTimer: boolean;
  };
  stats: {
    showEarnings: boolean;
    showHours: boolean;
    showGrades: boolean;
    groupByService: boolean;
  };
  clientTags: string[];
}

export const BUSINESS_CONFIGS: Record<BusinessType, BusinessConfig> = {
  fotografo: {
    id: 'fotografo',
    label: 'Fotógrafo',
    terms: {
      client: 'Cliente',
      session: 'Sesión',
      sessions: 'Sesiones',
      appointment: 'Cita',
      service: 'Servicio',
      price: 'Precio',
    },
    home: {
      showGallery: true,
      galleryTitle: 'Portfolio',
      enableTimer: true,
    },
    stats: {
      showEarnings: true,
      showHours: true,
      showGrades: false,
      groupByService: true,
    },
    clientTags: ['Boda', 'Corporativo', 'Familiar', 'Newborn', 'Producto', 'Eventos'],
  },
  abogado: {
    id: 'abogado',
    label: 'Abogado',
    terms: {
      client: 'Cliente',
      session: 'Consulta',
      sessions: 'Consultas',
      appointment: 'Cita',
      service: 'Caso',
      price: 'Honorarios',
    },
    home: {
      showGallery: false,
      galleryTitle: null,
      enableTimer: true,
    },
    stats: {
      showEarnings: true,
      showHours: true,
      showGrades: false,
      groupByService: true,
    },
    clientTags: ['Civil', 'Penal', 'Laboral', 'Mercantil', 'Familia', 'Inmobiliario'],
  },
  estudiante: {
    id: 'estudiante',
    label: 'Estudiante',
    terms: {
      client: 'Asignatura',
      session: 'Clase',
      sessions: 'Clases',
      appointment: 'Examen',
      service: 'Tarea',
      price: 'Nota',
    },
    home: {
      showGallery: false,
      galleryTitle: null,
      enableTimer: false,
    },
    stats: {
      showEarnings: false,
      showHours: true,
      showGrades: true,
      groupByService: false,
    },
    clientTags: ['Importante', 'Examen', 'Proyecto', 'Opcional', 'Urgente'],
  },
  restaurante: {
    id: 'restaurante',
    label: 'Restaurante',
    terms: {
      client: 'Comensal',
      session: 'Reserva',
      sessions: 'Reservas',
      appointment: 'Reserva',
      service: 'Servicio',
      price: 'Cuenta',
    },
    home: {
      showGallery: true,
      galleryTitle: 'Galería',
      enableTimer: false,
    },
    stats: {
      showEarnings: true,
      showHours: false,
      showGrades: false,
      groupByService: true,
    },
    clientTags: ['VIP', 'Regular', 'Evento', 'Corporativo', 'Celebración'],
  },
  electricista: {
    id: 'electricista',
    label: 'Electricista',
    terms: {
      client: 'Cliente',
      session: 'Servicio',
      sessions: 'Servicios',
      appointment: 'Cita',
      service: 'Trabajo',
      price: 'Presupuesto',
    },
    home: {
      showGallery: false,
      galleryTitle: null,
      enableTimer: true,
    },
    stats: {
      showEarnings: true,
      showHours: true,
      showGrades: false,
      groupByService: true,
    },
    clientTags: ['Urgente', 'Mantenimiento', 'Instalación', 'Reparación', 'Industrial', 'Doméstico'],
  },
  personal: {
    id: 'personal',
    label: 'Personalizado',
    terms: {
      client: 'Cliente',
      session: 'Cita',
      sessions: 'Citas',
      appointment: 'Cita',
      service: 'Servicio',
      price: 'Precio',
    },
    home: {
      showGallery: false,
      galleryTitle: null,
      enableTimer: true,
    },
    stats: {
      showEarnings: true,
      showHours: true,
      showGrades: false,
      groupByService: true,
    },
    clientTags: ['Personalizado'],
  },
};

// API Response Types
export interface Client {
  id: string;
  userId: string;
  name: string;
  email: string | null;
  phone: string | null;
  notes: string | null;
  tags: string | null;
  location: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Session {
  id: string;
  userId: string;
  clientId: string | null;
  title: string;
  dateTime: Date;
  durationMinutes: number;
  location: string | null;
  serviceType: string | null;
  price: number | null;
  priceStatus: string;
  status: string;
  notes: string | null;
  actualDuration: number | null;
  createdAt: Date;
  updatedAt: Date;
  client?: Client | null;
}

export interface Project {
  id: string;
  userId: string;
  clientId: string | null;
  name: string;
  folderPath: string | null;
  color: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Note {
  id: string;
  projectId: string | null;
  userId: string;
  title: string;
  content: string | null;
  tags: string | null;
  isTemplate: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserSettings {
  id: string;
  email: string;
  name: string | null;
  businessName: string | null;
  businessType: BusinessType;
  logoUrl: string | null;
  primaryColor: string;
}

// Statistics Types
export interface Statistics {
  monthYear: string;
  totalEarnings: number;
  totalHours: number;
  sessionsCount: number;
  topClients: Array<{ name: string; total: number }>;
  serviceBreakdown: Array<{ type: string; count: number; total: number }>;
  comparisonWithLastMonth: {
    earnings: number;
    hours: number;
    sessions: number;
  };
}
