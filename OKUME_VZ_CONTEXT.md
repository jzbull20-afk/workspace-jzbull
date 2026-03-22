# 📱 PROYECTO: OKUME VZ

## 🎯 IDENTIDAD

| Campo | Valor |
|-------|-------|
| **Nombre** | Okume VZ |
| **Concepto** | App de gestión personalizable con branding propio para profesionales con clientes |
| **Target Principal** | Fotógrafos (MVP) → Expandible a cualquier profesión con clientes + Estudiantes |
| **Diferenciador Único** | Logo personalizado del usuario + Estadísticas inteligentes + IA sin chatbot |
| **Modelo de Negocio** | Venta de licencia + opción de participación en ingresos (25% posible) |

---

## 🎨 REFERENCIAS DE DISEÑO

### Inspiración Principal

| Referencia | Qué copiamos | URL |
|------------|--------------|-----|
| **Replit Agent 4** | Página de inicio tipo álbum de fotos, animaciones fluidas al deslizar, transiciones suaves | https://replit.com/agent4 |
| **Grit (Habit Tracker)** | Diseño general clean/minimal, progress bars circulares, cards elegantes, tema oscuro/claro | https://gritapp.net |

### Principios de Diseño Unificados

```
┌─────────────────────────────────────────────────────────────┐
│  ESTÉTICA OKUME VZ                                          │
├─────────────────────────────────────────────────────────────┤
│  • Clean & Minimal (estilo Grit)                            │
│  • Animaciones fluidas al deslizar (estilo Replit)          │
│  • Transiciones suaves entre pantallas                      │
│  • Cards con sombras sutiles                                │
│  • Progress bars circulares para estadísticas               │
│  • Tema oscuro como default, modo claro opcional            │
│  • Tipografía: Sans-serif limpia (SF Pro / Inter)           │
│  • Colores: Negro profundo + acento customizable            │
│  • Mismo tema en TODA la app (sin quiebres visuales)        │
└─────────────────────────────────────────────────────────────┘
```

---

## 📐 ARQUITECTURA DE LA APP

### Navegación Principal (Bottom Tabs - Estilo WhatsApp)

```
┌─────────────────────────────────────────────────────────────┐
│                    [LOGO DEL USUARIO]                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                   CONTENIDO DE CADA TAB                     │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  🏠 INICIO  │  👥 CLIENTES  │  📅 AGENDA  │  📁 WORK  │  ⚙️  │
└─────────────────────────────────────────────────────────────┘
```

### Módulos Definidos

| # | Módulo | Descripción | Icono |
|---|--------|-------------|-------|
| 1 | **INICIO** | Álbum de fotos/portfolio + Quick Stats + Cronómetro sesión | 🏠 |
| 2 | **CLIENTES** | Tracker de clientes + Estadísticas (deslizar abajo) | 👥 |
| 3 | **AGENDA** | Calendario inteligente + Citas + Recordatorios | 📅 |
| 4 | **WORKSPACE** | Notas estilo Obsidian + Proyectos + Templates | 📁 |
| 5 | **AJUSTES** | Branding + Tipo de negocio + Perfil | ⚙️ |

---

## 🖼️ PANTALLA DE INICIO (DISEÑO DETALLADO)

### Concepto: Álbum de Fotos Dinámico (Estilo Replit Agent)

La pantalla de inicio es el **impacto visual**. Muestra el trabajo del fotógrafo como un álbum elegante y fluido.

```
┌─────────────────────────────────────────────────────────────┐
│  [Logo Usuario]                              [Notif] [Perfil]│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ╔═══════════════════════════════════════════════════════╗  │
│  ║                                                       ║  │
│  ║              ╔═════════════════════════╗              ║  │
│  ║              ║                         ║              ║  │
│  ║              ║     [FOTO DESTACADA]    ║              ║  │
│  ║              ║                         ║              ║  │
│  ║              ║   Sesión con María G.   ║              ║  │
│  ║              ║     15 Marzo 2025       ║              ║  │
│  ║              ╚═════════════════════════╝              ║  │
│  ║                                                       ║  │
│  ║  ← Deslizar horizontalmente para ver más →           ║  │
│  ║                                                       ║  │
│  ║  [Foto 1] [Foto 2] [Foto 3] [Foto 4] [Foto 5]        ║  │
│  ║    ●        ○        ○        ○        ○             ║  │
│  ╚═══════════════════════════════════════════════════════╝  │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  📊 QUICK STATS                                     │   │
│  │  ┌─────────┐ ┌─────────┐ ┌─────────┐               │   │
│  │  │ 12      │ │ 18.5h   │ │ €2,450  │               │   │
│  │  │ sesiones│ │ este mes│ │ ingresos│               │   │
│  │  └─────────┘ └─────────┘ └─────────┘               │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  🕐 PRÓXIMA CITA: Hoy 17:00 - Parque Central        │   │
│  │                              [INICIAR SESIÓN]        │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  🏠 INICIO  │  👥 CLIENTES  │  📅 AGENDA  │  📁 WORK  │  ⚙️  │
└─────────────────────────────────────────────────────────────┘
```

### Características del Álbum (Pantalla Inicio)

| Feature | Descripción |
|---------|-------------|
| **Carrusel de fotos** | Deslizar horizontalmente con animación fluida (estilo Replit) |
| **Parallax sutil** | Las fotos se mueven ligeramente diferente al scroll |
| **Fade in/out** | Transiciones suaves entre fotos |
| **Zoom on tap** | Ver foto en pantalla completa |
| **Info overlay** | Nombre del cliente + fecha de la sesión |
| **Indicadores** | Puntos debajo indicando posición en el carrusel |

---

## 👥 MÓDULO CLIENTES (DISEÑO DETALLADO)

### Estructura: Tracker + Estadísticas (Deslizar Abajo)

```
┌─────────────────────────────────────────────────────────────┐
│  👥 CLIENTES                                    [+ Nuevo]   │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  🔍 [Buscar cliente...]                                     │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ 👤 María García                                     │   │
│  │ 📅 Última: 15 Mar 2025 | Próxima: 22 Abr           │   │
│  │ 💰 Total: €450 | ⭐ Boda                            │   │
│  │ [Editar] [Ver historial]                            │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ 👤 Tech Startup                                     │   │
│  │ 📅 Última: 10 Mar 2025 | Próxima: --               │   │
│  │ 💰 Total: €380 | ⭐ Corporativo                     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ──────────── DESLIZA PARA ESTADÍSTICAS ↓ ─────────────    │
│                                                             │
│  ═══════════════════════════════════════════════════════   │
│                                                             │
│  📊 ESTADÍSTICAS                                            │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ [MARZO 2025] ◀ ▶                                    │   │
│  │                                                     │   │
│  │ 💰 INGRESOS TOTALES                                 │   │
│  │    €2,450                                           │   │
│  │    ▲ +18% vs febrero                                │   │
│  │                                                     │   │
│  │ 📈 GRÁFICO BARRAS MENSUAL                           │   │
│  │    Ene | Feb | Mar | Abr | May                     │   │
│  │    ██   ██   ████                                   │   │
│  │                                                     │   │
│  │ 🏆 TOP CLIENTES                                     │   │
│  │    1. García Wedding......€450                      │   │
│  │    2. Tech Startup........€380                      │   │
│  │    3. Familia Martínez...€320                       │   │
│  │                                                     │   │
│  │ 📈 POR TIPO DE SERVICIO                             │   │
│  │    Bodas........████████ €1,200                     │   │
│  │    Corporativo..█████ €750                          │   │
│  │    Familiar.....███ €500                            │   │
│  │                                                     │   │
│  │ ⏱️ HORAS TRABAJADAS                                 │   │
│  │    32h este mes | €76.5/hora promedio               │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  🏠 INICIO  │  👥 CLIENTES  │  📅 AGENDA  │  📁 WORK  │  ⚙️  │
└─────────────────────────────────────────────────────────────┘
```

### Ficha de Cliente (Datos Editables)

| Campo | Tipo | Editable | Sincroniza con Stats |
|-------|------|----------|---------------------|
| Nombre | Texto | ✅ | - |
| Teléfono | Texto | ✅ | - |
| Email | Texto | ✅ | - |
| Notas | Texto largo | ✅ | - |
| Tags | Chips | ✅ | Sí (para gráfico "por tipo") |
| **Precio sesión** | Número € | ✅ | ✅ **Sí** |
| Ubicación | Texto | ✅ | - |
| Evento/Tipo | Dropdown | ✅ | ✅ **Sí** |
| Fecha sesión | Fecha | ✅ | - |
| Estado | Pendiente/Pagado | ✅ | ✅ **Sí** |
| **Posponer precio** | Toggle | ✅ | ✅ **Sí** |

---

## ⚙️ SISTEMA DE BRANDING DINÁMICO

### El Diferenciador Clave: Logo Personalizado

```
┌─────────────────────────────────────────────────────────────┐
│  CONFIGURACIÓN DE MARCA                                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  [PREVIEW DEL LOGO EN TIEMPO REAL]                          │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                     │   │
│  │              [Logo del Usuario]                     │   │
│  │              Nombre del Negocio                     │   │
│  │                                                     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ 📷 Subir Logo                                       │   │
│  │                                                     │   │
│  │ Formatos: PNG (mín. 1024x1024px), SVG              │   │
│  │ El logo se verá profesional en toda la app         │   │
│  │                                                     │   │
│  │ [Seleccionar archivo]  [Tomar foto]                │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ 🎨 Color Principal                                  │   │
│  │                                                     │   │
│  │ [●] Negro    [●] Azul    [●] Verde    [●] Rojo     │   │
│  │ [Personalizado...]                                   │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ 📝 Nombre del Negocio                               │   │
│  │                                                     │   │
│  │ [Estudio Fotografía García________________]         │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ 💼 Tipo de Negocio (afecta módulos)                │   │
│  │                                                     │   │
│  │ [▼ Fotógrafo - DEFAULT]                             │   │
│  │     Abogado                                         │   │
│  │     Restaurante                                     │   │
│  │     Electricista                                    │   │
│  │     Estudiante                                      │   │
│  │     Personalizar...                                 │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Ubicaciones del Logo en la App

| Ubicación | Tamaño | Formato | Descripción |
|-----------|--------|---------|-------------|
| **Splash Screen** | Grande (centrado) | PNG animado | Aparece al abrir la app con fade-in |
| **Header principal** | 32-44px altura | PNG/SVG | Esquina superior izquierda |
| **Icono de la app** | 180x180px | PNG | Se genera automáticamente |
| **Login Screen** | Mediano (centrado) | PNG/SVG | Pantalla de inicio de sesión |
| **Documentos PDF** | Footer | PNG | Facturas, contratos generados |

### Especificaciones Técnicas del Logo

```javascript
// Validación de logo
const LOGO_REQUIREMENTS = {
  minWidth: 1024,           // px
  minHeight: 1024,          // px
  formats: ['PNG', 'SVG'],
  maxFileSize: 5,           // MB
  recommendedFormat: 'PNG con transparencia',
  
  // Versiones generadas automáticamente
  versions: {
    icon: { width: 180, height: 180 },      // Para icono app
    header: { height: 44 },                  // Para header
    splash: { width: 300, height: 300 },    // Para splash
    document: { height: 60 }                 // Para PDFs
  }
};
```

---

## 🔄 SISTEMA DE CAMBIO DE NEGOCIO (SIMPLE)

### Principio: Cambio Sencillo de Código

La modificación entre tipos de negocio debe ser **mínima y centralizada**. Un solo archivo de configuración cambia toda la app.

```javascript
// /config/businessConfig.js

export const BUSINESS_TYPES = {
  
  FOTOGRAFO: {
    id: 'fotografo',
    label: 'Fotógrafo',
    default: true, // ← DEFAULT para el MVP
    
    // Nomenclatura
    terms: {
      client: 'Cliente',
      session: 'Sesión',
      sessions: 'Sesiones',
      appointment: 'Cita',
      service: 'Servicio',
      price: 'Precio',
    },
    
    // Módulo INICIO
    home: {
      showGallery: true,        // ← Muestra el álbum de fotos
      galleryTitle: 'Portfolio',
      enableTimer: true,        // ← Cronómetro de sesión
    },
    
    // Módulo CLIENTES
    clients: {
      fields: ['nombre', 'telefono', 'email', 'tipo_evento', 'ubicacion', 'precio'],
      tags: ['Boda', 'Corporativo', 'Familiar', 'Newborn', 'Producto'],
    },
    
    // Estadísticas
    stats: {
      showEarnings: true,
      showHours: true,
      groupByService: true,
    }
  },
  
  ABOGADO: {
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
      showGallery: false,       // ← Sin álbum
      galleryTitle: null,
      enableTimer: true,        // ← Tiempo facturable
    },
    
    clients: {
      fields: ['nombre', 'telefono', 'email', 'tipo_caso', 'expediente', 'honorarios'],
      tags: ['Civil', 'Penal', 'Laboral', 'Mercantil', 'Familia'],
    },
    
    stats: {
      showEarnings: true,
      showHours: true,
      hourlyRate: true,         // ← Tarifa por hora
    }
  },
  
  ESTUDIANTE: {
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
      enableTimer: false,       // ← Sin cronómetro
    },
    
    clients: {
      fields: ['asignatura', 'profesor', 'horario', 'nota_objetivo'],
      tags: ['Importante', 'Examen', 'Proyecto', 'Opcional'],
    },
    
    stats: {
      showEarnings: false,      // ← Sin dinero
      showHours: true,
      showGrades: true,         // ← Estadísticas de notas
      groupBySubject: true,
    }
  },
  
  // Más tipos...
  RESTAURANTE: { /* ... */ },
  ELECTRICISTA: { /* ... */ },
};

// Uso en la app:
import { BUSINESS_TYPES } from './config/businessConfig';
const currentBusiness = BUSINESS_TYPES[user.businessType] || BUSINESS_TYPES.FOTOGRAFO;
```

---

## 🤖 INTEGRACIÓN DE IA (SIN CHATBOT)

### Las 5 Formas de IA en Okume VZ

| # | Funcionalidad | Input | Output | Dónde |
|---|---------------|-------|--------|-------|
| 1 | **Procesamiento de voz → acción** | Audio: "Cita con María viernes 5pm" | Crea cita automática | Módulo Agenda |
| 2 | **Predicción inteligente** | Historial | Sugiere duración, cliente recurrente | Al crear cita |
| 3 | **Recordatorios contextuales** | Notas previas | "Recuerda: a María le gustan los atardeceres" | Antes de sesión |
| 4 | **Generación automática** | Datos del cliente | Mensaje WhatsApp de confirmación | Módulo Clientes |
| 5 | **Inbox de voz** | Notas de voz grabadas | Procesa y crea tareas/citas/recordatorios | Botón flotante |

### Flujo: Procesamiento de Voz → Acción

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  Usuario presiona 🎤 y dice:                                │
│  "Cita con los Hernández el viernes a las 5,               │
│   sesión familiar en el estudio, cobrar 200"               │
│                                                             │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  IA procesa:                                                │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ INTENCIÓN: Crear cita                               │   │
│  │ CLIENTE: Hernández (¿crear nuevo?)                  │   │
│  │ FECHA: Viernes (próximo) → 21 Marzo                 │   │
│  │ HORA: 17:00 - 18:30 (duración estimada 1.5h)        │   │
│  │ TIPO: Familiar                                      │   │
│  │ UBICACIÓN: Estudio                                  │   │
│  │ PRECIO: €200                                        │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  App muestra notificación elegante:                         │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ ✅ Cita creada                                      │   │
│  │    Hernández - Viernes 21, 17:00                    │   │
│  │    Familiar | Estudio | €200                        │   │
│  │                                                     │   │
│  │    [Deshacer] [Editar]                              │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ STACK TECNOLÓGICO

| Componente | Tecnología | Motivo |
|------------|------------|--------|
| **Frontend** | React Native + Expo | Multiplataforma, fácil para 20% conocimiento |
| **Backend** | Supabase | Auth, DB, Storage todo en uno |
| **Base de datos** | PostgreSQL (Supabase) | Relacional, robusta |
| **IA - Voz** | OpenAI Whisper | Transcripción precisa |
| **IA - Procesamiento** | OpenAI GPT-4o-mini | Extracción de intenciones |
| **Storage** | Supabase Storage | Fotos, logos, documentos |
| **Animaciones** | React Native Reanimated | Fluidez estilo Replit |
| **Navegación** | React Navigation | Bottom tabs |
| **Gráficos** | React Native Chart Kit | Estadísticas visuales |

---

## 📊 ESQUEMA DE BASE DE DATOS

```sql
-- Tabla: users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE,
  full_name TEXT,
  business_type TEXT DEFAULT 'fotografo',
  business_name TEXT,
  logo_url TEXT,
  primary_color TEXT DEFAULT '#1F4E79',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabla: clients
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  notes TEXT,
  tags TEXT[],
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabla: sessions (citas/sesiones)
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  client_id UUID REFERENCES clients(id),
  title TEXT,
  date_time TIMESTAMP,
  duration_minutes INTEGER,
  location TEXT,
  service_type TEXT,
  price DECIMAL(10,2),
  status TEXT DEFAULT 'scheduled', -- scheduled, completed, cancelled
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabla: session_photos (para el álbum)
CREATE TABLE session_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES sessions(id),
  photo_url TEXT NOT NULL,
  is_featured BOOLEAN DEFAULT false,
  display_order INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabla: projects (workspace)
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  client_id UUID REFERENCES clients(id),
  name TEXT NOT NULL,
  folder_path TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabla: notes (workspace)
CREATE TABLE notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id),
  title TEXT,
  content TEXT,
  tags TEXT[],
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tabla: voice_notes (inbox de voz)
CREATE TABLE voice_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  audio_url TEXT,
  transcription TEXT,
  processed_intent JSONB, -- {type, entities, action_taken}
  status TEXT DEFAULT 'pending', -- pending, processed, ignored
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabla: statistics_cache (para rendimiento)
CREATE TABLE statistics_cache (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  month_year TEXT, -- "2025-03"
  total_earnings DECIMAL(10,2),
  total_hours DECIMAL(10,2),
  sessions_count INTEGER,
  top_clients JSONB,
  service_breakdown JSONB,
  updated_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🚀 FASES DE DESARROLLO

### FASE 0: SETUP (1-2 días)
- [ ] Inicializar proyecto Expo con TypeScript
- [ ] Configurar navegación con bottom tabs
- [ ] Conectar Supabase (auth + db)
- [ ] Crear estructura de carpetas
- [ ] Configurar tema global (colores, tipografía)

### FASE 1: BRANDING CORE (1 semana)
- [ ] Sistema de logo dinámico (upload, validación, renderizado)
- [ ] Splash screen personalizado
- [ ] Selector de color primario
- [ ] Selector de tipo de negocio
- [ ] Pantalla de ajustes completa

### FASE 2: MÓDULOS PRINCIPALES (2 semanas)

**2A: Módulo CLIENTES + ESTADÍSTICAS**
- [ ] Lista de clientes con cards
- [ ] Formulario crear/editar cliente
- [ ] Input de precio por sesión
- [ ] Dashboard de estadísticas (deslizar abajo)
- [ ] Gráficos: ingresos, horas, top clientes
- [ ] Comparativa mensual
- [ ] Exportar PDF

**2B: Módulo INICIO (Álbum)**
- [ ] Carrusel de fotos con animaciones fluidas
- [ ] Quick stats en dashboard
- [ ] Cronómetro de sesión
- [ ] Próxima cita destacada

**2C: Módulo AGENDA**
- [ ] Vista calendario (mes/semana/día)
- [ ] Crear/editar/eliminar citas
- [ ] Vincular con clientes
- [ ] Recordatorios locales

**2D: Módulo WORKSPACE**
- [ ] Estructura de carpetas
- [ ] Editor de notas básico
- [ ] Sistema de tags
- [ ] Templates precargados

### FASE 3: INTELIGENCIA ARTIFICIAL (1 semana)
- [ ] Botón de grabación flotante
- [ ] Transcripción con Whisper
- [ ] Parser de intención (GPT)
- [ ] Ejecución automática de acciones
- [ ] Inbox de voz

### FASE 4: POLISH (1 semana)
- [ ] Animaciones y microinteracciones
- [ ] Estados vacíos con ilustraciones
- [ ] Onboarding
- [ ] Modo offline
- [ ] Tema oscuro/claro
- [ ] Performance optimization

### FASE 5: DEPLOY (2-3 días)
- [ ] Build iOS (TestFlight)
- [ ] Versión con branding del cliente
- [ ] Documentación de usuario
- [ ] Video demo
- [ ] Sistema de licencias

---

## 📁 ESTRUCTURA DE CARPETAS

```
okume-vz/
├── App.tsx                 # Entry point
├── app.json                # Expo config
├── package.json
├── tsconfig.json
│
├── src/
│   ├── config/
│   │   ├── businessConfig.ts    # ← Config centralizada de negocios
│   │   ├── theme.ts             # Colores, tipografía
│   │   └── supabase.ts          # Cliente Supabase
│   │
│   ├── screens/
│   │   ├── HomeScreen.tsx       # Álbum + Quick Stats
│   │   ├── ClientsScreen.tsx    # Tracker + Stats (scroll)
│   │   ├── AgendaScreen.tsx     # Calendario
│   │   ├── WorkspaceScreen.tsx  # Notas estilo Obsidian
│   │   └── SettingsScreen.tsx   # Branding + Config
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   └── ...
│   │   ├── home/
│   │   │   ├── PhotoCarousel.tsx    # Carrusel estilo Replit
│   │   │   ├── QuickStats.tsx
│   │   │   └── SessionTimer.tsx
│   │   ├── clients/
│   │   │   ├── ClientCard.tsx
│   │   │   ├── ClientForm.tsx
│   │   │   └── StatsDashboard.tsx
│   │   ├── branding/
│   │   │   ├── LogoUploader.tsx
│   │   │   ├── LogoPreview.tsx
│   │   │   └── ColorPicker.tsx
│   │   └── ai/
│   │       ├── VoiceButton.tsx
│   │       ├── VoiceProcessor.ts
│   │       └── IntentParser.ts
│   │
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useClients.ts
│   │   ├── useSessions.ts
│   │   ├── useStatistics.ts
│   │   └── useVoiceInput.ts
│   │
│   ├── services/
│   │   ├── supabaseService.ts
│   │   ├── aiService.ts
│   │   └── storageService.ts
│   │
│   ├── types/
│   │   ├── database.ts
│   │   ├── business.ts
│   │   └── navigation.ts
│   │
│   └── utils/
│       ├── formatters.ts
│       ├── validators.ts
│       └── helpers.ts
│
└── assets/
    ├── images/
    ├── fonts/
    └── icons/
```

---

## 🎯 ESTADO ACTUAL

| Campo | Valor |
|-------|-------|
| **Fase actual** | 0 - SETUP |
| **Última tarea completada** | Documento de contexto creado |
| **Próxima tarea** | 0.1 - Inicializar proyecto Expo |
| **Fecha de inicio** | Hoy |
| **Fecha objetivo MVP** | +4-6 semanas |

---

## 💡 NOTAS IMPORTANTES

1. **Logo por defecto**: La app ya viene con el logo del cliente preconfigurado (no vacío)
2. **Default business type**: Fotógrafo (pero puede cambiarse fácilmente)
3. **Estadísticas sincronizadas**: Todo dato editado en cliente afecta las stats automáticamente
4. **Precio posponible**: El usuario puede marcar un precio como "pendiente de confirmación"
5. **Tema unificado**: TODA la app tiene el mismo diseño, sin quiebres visuales

---

*Documento actualizado: Marzo 2025*
*Proyecto: OKUME VZ*
