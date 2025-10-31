# Arquitetura Técnica - ExecutiveAI Pro

## 📐 VISÃO GERAL

ExecutiveAI Pro é uma plataforma SaaS full-stack que combina:
- Plataforma de formulários com qualificação de leads
- Dashboard WhatsApp em tempo real
- Sistema multi-tenant
- Autenticação JWT + Biométrica

## 🏗️ ARQUITETURA DO SISTEMA

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENTE (Browser)                     │
│  React 18 + TypeScript + Vite + Tailwind CSS            │
└─────────────────┬───────────────────────────────────────┘
                  │ HTTP/WebSocket
                  ▼
┌─────────────────────────────────────────────────────────┐
│           SERVIDOR INTEGRADO (Port 5000)                │
│  server_whatsapp/index.ts - Express + Vite Middleware   │
├─────────────────────────────────────────────────────────┤
│  • Express API routes (/api/*)                          │
│  • Vite dev server (HMR, assets)                        │
│  • Static file serving (production)                     │
└─────────┬───────────────────────────────────┬───────────┘
          │                                   │
          ▼                                   ▼
┌──────────────────────┐         ┌──────────────────────┐
│  PostgreSQL Database │         │  External Services   │
│  (Replit Database)   │         │  • Supabase          │
│  • users             │         │  • Evolution API     │
│  • forms             │         │  • Google Calendar   │
│  • submissions       │         │  • Pluggy.ai         │
│  • leads             │         └──────────────────────┘
│  • whatsapp_config   │
│  • 30+ outras tabelas│
└──────────────────────┘
```

## 🔄 FLUXO DE REQUISIÇÃO

### 1. Frontend Request
```typescript
// Cliente faz requisição
fetch('/api/forms')
  ↓
// Vite proxy (dev) ou Express (prod)
  ↓
// Express middleware stack:
  - CORS
  - JSON parser
  - Logging
  - Auth check (se necessário)
  ↓
// Route handler
  ↓
// Database query (Drizzle ORM)
  ↓
// Response JSON
```

### 2. Autenticação Flow
```
Login Request
  ↓
POST /api/auth/login
  ↓
Validate credentials (bcrypt)
  ↓
Check database users table
  ↓
Generate JWT token
  ↓
Set session
  ↓
Return { token, user }
```

### 3. WhatsApp Integration
```
Evolution API Webhook
  ↓
POST /api/evolution/webhook
  ↓
Parse message
  ↓
Update leads table
  ↓
Trigger notifications
  ↓
Update UI (real-time)
```

## 📦 MÓDULOS PRINCIPAIS

### Frontend (src/)
```
src/
├── components/           # Componentes reutilizáveis
│   ├── ui/              # shadcn/ui components
│   ├── billing/         # Componentes de cobrança
│   ├── calendar/        # Integração Google Calendar
│   └── kanban/          # Board estilo Notion
│
├── modules/
│   └── formulario/      # Módulo isolado de formulários
│       ├── frontend/    # UI do formulário
│       ├── whatsapp/    # UI WhatsApp dashboard
│       └── shared/      # db-schema.ts (compartilhado)
│
├── pages/               # Páginas da aplicação
├── hooks/               # Custom React hooks
└── lib/                 # Utilitários
```

### Backend (server/ e server_whatsapp/)
```
server/
├── routes/              # Rotas organizadas por feature
│   ├── auth.ts         # Autenticação
│   ├── forms.ts        # CRUD de formulários
│   ├── evolution.ts    # WhatsApp Evolution API
│   ├── billing.ts      # Pluggy.ai integration
│   └── workspace.ts    # Workspace Notion-style
│
├── lib/                 # Serviços core
│   ├── evolutionApi.ts # Client Evolution API
│   ├── supabase.ts     # Client Supabase
│   ├── email.ts        # Resend integration
│   ├── queue.ts        # Background jobs
│   └── cache.ts        # Redis/In-memory cache
│
└── middleware/          # Express middleware
    ├── auth.ts         # JWT verification
    ├── rateLimiter.ts  # Rate limiting
    └── multiTenantAuth.ts  # Multi-tenant isolation

server_whatsapp/         # Servidor integrado
├── index.ts            # Entry point (Express + Vite)
├── routes.ts           # Rotas WhatsApp
├── vite.ts             # Vite middleware setup
└── db.ts               # Database connection
```

## 🗄️ DATABASE SCHEMA

### Tabelas Principais

```typescript
// users - Autenticação
users: {
  id: serial
  email: text (unique)
  password_hash: text
  name: text
  company_name: text
  plan_type: text (free/pro/enterprise)
  role: text (admin/user)
  active: boolean
}

// forms - Formulários criados
forms: {
  id: serial
  title: text
  description: text
  fields: jsonb
  scoring_config: jsonb
  created_by: integer (user_id)
  published: boolean
}

// submissions - Respostas dos formulários
submissions: {
  id: serial
  form_id: integer
  answers: jsonb
  score: integer
  status: text (approved/rejected/pending)
  submitted_at: timestamp
}

// leads - Leads sincronizados do Supabase
leads: {
  id: serial
  phone: text (unique)
  name: text
  status: text (approved/rejected/etc)
  form_data: jsonb
  last_sync: timestamp
}

// configurations_whatsapp - Config Evolution API
configurations_whatsapp: {
  id: serial
  user_id_whatsapp: text
  api_url_whatsapp: text
  api_key_whatsapp: text
  instance_whatsapp: text
}
```

**Total: 37+ tabelas** (workspace, calendar, billing, etc.)

## 🔐 SEGURANÇA

### Autenticação
- **JWT tokens** para sessões
- **bcrypt** para hash de senhas (10 rounds)
- **Biometric support** (WebAuthn)
- Session expiration (24h padrão)

### API Security
```typescript
// Rate limiting
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 100 // max requests
}))

// CORS
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS,
  credentials: true
}))

// Input validation (Zod)
const schema = z.object({ ... })
schema.parse(req.body)
```

### Multi-tenancy
- Row-level security (user_id filtering)
- Isolated data per company
- Tenant context injection

## 🚀 PERFORMANCE

### Frontend Optimizations
```typescript
// Code splitting
const FormBuilder = lazy(() => import('./components/FormBuilder'))

// Chunk splitting (vite.config.ts)
manualChunks: {
  'react-vendor': ['react', 'react-dom'],
  'ui-vendor': ['@radix-ui/*']
}

// React Query caching
useQuery(['forms'], fetchForms, {
  staleTime: 5 * 60 * 1000 // 5 min cache
})
```

### Backend Optimizations
```typescript
// Redis caching (with in-memory fallback)
const cached = await cache.get('forms')
if (cached) return cached

// Database query optimization
await db.select()
  .from(forms)
  .where(eq(forms.userId, userId))
  .limit(50)

// Background jobs
queue.add('send-email', { to, subject, body })
```

## 🔌 INTEGRAÇÕES

### Supabase
```typescript
// Form submissions storage
const supabase = createClient(url, key)
await supabase
  .from('submissions')
  .insert({ form_id, answers })
```

### Evolution API (WhatsApp)
```typescript
// Send message
POST /message/sendText/:instance
{
  number: "5511999999999",
  text: "Olá!"
}

// Get chats
GET /chat/findMessages/:instance
```

### Pluggy.ai (Open Banking)
```typescript
// Connect bank account
const connector = new PluggyConnect({
  clientId: process.env.PLUGGY_CLIENT_ID
})
```

### Google Calendar
```typescript
// Sync events
const calendar = google.calendar({ version: 'v3', auth })
await calendar.events.list({ calendarId: 'primary' })
```

## 📊 MONITORAMENTO

### Logs
```typescript
// Pino logger
log.info({ userId, action: 'form_created' })
log.error({ error, context: 'evolution_api' })
```

### Error Tracking
```typescript
// Sentry integration
Sentry.captureException(error, {
  tags: { feature: 'whatsapp' }
})
```

### Metrics
- Request duration logging
- API endpoint hit counts
- Database query performance
- Cache hit/miss ratios

## 🔄 DEPLOYMENT

### Development
```bash
npm run dev
# Vite dev server + Express API on port 5000
# HMR enabled for instant updates
```

### Production
```bash
npm run build    # Vite build -> dist/
npm start        # Express serves static files + API
```

### Replit Autoscale
```yaml
build: ["npm", "run", "build"]
run: ["npm", "start"]
target: autoscale  # Serverless auto-scaling
```

## 🧩 TECNOLOGIAS COMPLETAS

### Frontend
- React 18.3.1
- TypeScript 5.9.2
- Vite 5.4.21
- Tailwind CSS 3.4.17
- shadcn/ui (54 componentes)
- React Query 5.89.0
- Wouter 3.7.1 (routing)
- Zustand 5.0.8 (state)

### Backend
- Node.js 20.x
- Express 5.1.0
- TypeScript 5.9.2
- Drizzle ORM 0.44.7
- PostgreSQL
- bcryptjs 3.0.2
- jsonwebtoken 9.0.2

### DevOps
- Drizzle Kit (migrations)
- tsx (TypeScript execution)
- Concurrently (parallel scripts)
- Playwright (E2E tests)

---

**Esta arquitetura suporta escalabilidade e manutenibilidade do código.**
