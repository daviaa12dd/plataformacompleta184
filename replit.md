# ExecutiveAI Pro - Replit Project Documentation

## Overview
ExecutiveAI Pro is a full-stack SaaS platform for comprehensive business management, featuring AI-powered tools. It provides an executive dashboard, Google Calendar integration, a Notion-style workspace, billing, and biometric authentication. Optimized for Replit, the platform offers a robust, all-in-one solution with significant market potential. Key capabilities include client management, a complete form builder with WhatsApp integration, and a real-time WhatsApp dashboard.

## User Preferences
- I prefer simple language
- I like functional programming
- I want iterative development
- Ask before making major changes
- I prefer detailed explanations
- Do not make changes to the folder Z
- Do not make changes to the file Y

## System Architecture
The application uses a modern tech stack: React 18, TypeScript, Vite, Tailwind CSS, Radix UI, React Query, and Wouter for the frontend with PWA support. The backend is an Express.js and TypeScript API, utilizing PostgreSQL with Drizzle ORM, JWT authentication, multi-tenancy, background job queues, and security middleware. A unified multi-channel notification service (Push, Email, WhatsApp) with intelligent channel selection is implemented. UI/UX features a premium theme with glassmorphism, golden accents, and a customizable color scheme selector. The project structure modularizes frontend, backend, and shared code.

**Core Features:**
- Executive Dashboard for real-time business metrics.
- Client Management (CRM).
- Google Calendar synchronization.
- Notion-style Workspace (pages, databases).
- Formulário Platform: Complete form builder with WhatsApp integration.
- WhatsApp Dashboard: Real-time conversation management with Evolution API.
- Billing with Pluggy.ai integration.
- JWT and optional biometric authentication.
- PWA with offline capabilities and Web Push notifications.
- Unified multi-channel notification system.
- Customizable color scheme selector.

**Technical Implementations:**
- Background job queues for async processing (emails, analytics, notifications, data-processing).
- Rate limiting on API endpoints.
- Multi-tenant architecture.
- Automatic monitoring and limit tracking.
- Redis caching (with in-memory fallback).
- Standardized desktop page headers.
- Modular platform architecture with dedicated modules in `src/modules/`.

**UI/UX Decisions:**
- Premium theme with glassmorphism and golden accents.
- Customizable color scheme selector.
- Consistent desktop page headers.

**Feature Specifications:**
- **Formulário Platform**: Integrated via `/formulario` route, using React Router for main routing and Wouter internally.
- **WhatsApp Platform**: Independent module at `/whatsapp`, supporting real-time conversation management and Evolution API configuration. It includes a labels system for lead categorization.

## External Dependencies
- **Pluggy.ai:** Open Banking integration.
- **Supabase:** Workspace storage and form submissions.
- **Google Calendar API:** Calendar integration.
- **Evolution API:** WhatsApp Business integration (credentials managed via Replit Secrets).
- **N8N:** Automation workflows.
- **Sentry:** Error monitoring.
- **Resend:** Email service.
- **PostgreSQL:** Primary database.

## 🚀 Setup Após Fresh Import (INÍCIO RÁPIDO)

**IMPORTANTE:** Execute estes passos toda vez que importar o projeto no Replit!

**Last Import Setup:** October 31, 2025 (Latest - Fresh GitHub Import)
- ✅ Database schema symlink created (`shared/` → `src/modules/formulario/shared/`)
- ✅ PostgreSQL database configured with DATABASE_URL (pre-existing)
- ✅ Dependencies installed via npm install --legacy-peer-deps
- ✅ Database schema pushed successfully via `npm run db:push`
- ✅ Development workflow configured on port 5000 with webview output
- ✅ Deployment configured for autoscale (build: npm run build, run: npm start)
- ✅ Vite config already optimized for Replit proxy with allowedHosts: true
- ✅ Server running successfully on http://0.0.0.0:5000
- ⚠️  **SECURITY**: Default SESSION_SECRET must be changed for production (see Security section below)
- ⚠️  **NEXT STEP**: Create a user account using `npm run criar-usuario` to access the application

### 1. Criar PostgreSQL Database (OBRIGATÓRIO)
Antes de tudo, você DEVE ter um banco de dados PostgreSQL:

1. No Replit, vá em **Tools → Database**
2. Clique em **Create Database** (se não tiver um)
3. Escolha **PostgreSQL**
4. O Replit configurará automaticamente a variável `DATABASE_URL`

**Verificar se DATABASE_URL existe:**
```bash
env | grep DATABASE_URL
```

Se não mostrar nada, crie o database pelo painel do Replit primeiro!

### 2. Dependências (Já Instaladas Automaticamente)
As dependências já devem estar instaladas. Se precisar reinstalar:
```bash
npm install --legacy-peer-deps
```

### 3. Sincronizar Schema do Banco de Dados
**Obrigatório:** Cria todas as tabelas no PostgreSQL incluindo a tabela `users`:
```bash
npm run db:push
```

**Importante:** Este comando só funciona se você tiver criado o PostgreSQL database no passo 1!

### 4. Criar Usuário Administrador
Use o script interativo para criar seu primeiro usuário.

**Método 1: Comando Direto (Recomendado)**
```bash
node criar-usuario.js
```
*Nota: O arquivo `criar-usuario.js` usa ES modules (import/export) compatível com o `package.json` do projeto.*

**Método 2: Via NPM**
```bash
npm run criar-usuario
```

**Método 3: Versão CommonJS (Alternativa)**
```bash
node criar-usuario.cjs
```

O script perguntará:
- 📧 Email
- 👤 Nome
- 🏢 Empresa (opcional)
- 🔐 Senha (mínimo 6 caracteres)

**Método 3: Código Node.js Direto (Avançado)**
```javascript
node -e "
const bcrypt = require('bcryptjs');
const pg = require('pg');
async function createUser() {
  const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
  const passwordHash = await bcrypt.hash('suasenha', 10);
  const result = await pool.query(
    'INSERT INTO users (email, name, password_hash, company_name, plan_type, role, active) VALUES (\$1, \$2, \$3, \$4, \$5, \$6, \$7) RETURNING *',
    ['seu@email.com', 'Seu Nome', passwordHash, 'Sua Empresa', 'pro', 'admin', true]
  );
  console.log('✅ Usuário criado:', result.rows[0]);
  await pool.end();
}
createUser();
"
```

### 5. Iniciar o Servidor
O workflow já está configurado! Basta clicar em **Run** ou executar:
```bash
npm run dev
```

O servidor iniciará em `http://0.0.0.0:5000` (Replit exibe automaticamente no webview).

### 6. Fazer Login
Acesse a aplicação e faça login com as credenciais criadas no passo 4.

---

## 📊 Sistema de Autenticação Multi-Camadas

O sistema implementa autenticação com **fallback inteligente**:

1. **Primeiro:** Consulta a tabela `users` no PostgreSQL
2. **Fallback:** Se não encontrar, usa variáveis de ambiente

### Tabela Users (Banco de Dados)
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  company_name TEXT,
  plan_type TEXT DEFAULT 'pro',
  role TEXT DEFAULT 'admin',
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Variáveis de Ambiente (Fallback)
Configuradas em `start.sh`:
- `CLIENT_LOGIN_EMAIL` (padrão: daviemericko@gmail.com)
- `CLIENT_LOGIN_PASSWORD_HASH` (opcional, tem fallback)
- `JWT_SECRET` (opcional, tem fallback para desenvolvimento)

---

## 🔑 Secrets Opcionais (Replit Secrets)

Configure em **Tools → Secrets** para funcionalidades adicionais:

### Supabase (Formulários)
- `SUPABASE_URL` - URL do projeto Supabase
- `SUPABASE_ANON_KEY` - Chave anônima do Supabase

### Evolution API (WhatsApp Real)
- `API_KEY_EVOLUTION` - Chave API global
- `URL_EVOLUTION` - URL base da Evolution API
- `NOME_DA_INSTANCIA` - Nome da instância WhatsApp

### Outros
- `JWT_SECRET` - Chave para assinar tokens JWT (opcional, tem fallback)
- `SESSION_SECRET` - Chave de sessão (opcional, tem fallback)

**Nota:** O sistema funciona sem estes secrets em modo desenvolvimento/demo.

---

## 🔒 Security & Configuration

### ⚠️ CRITICAL: Production Secrets (OBRIGATÓRIO PARA PRODUÇÃO)

**ANTES DE FAZER DEPLOY EM PRODUÇÃO**, você DEVE configurar os seguintes secrets em **Tools → Secrets**:

**Segurança Essencial:**
- `SESSION_SECRET` - Chave aleatória forte (mínimo 32 caracteres) para assinar sessões
  - **NUNCA use o valor padrão em produção!**
  - Gere uma chave forte: `openssl rand -base64 32`
  - Ou use: https://randomkeygen.com/

**Autenticação (Opcional - sistema usa banco de dados):**
- O sistema usa a tabela `users` no PostgreSQL para autenticação
- As variáveis CLIENT_LOGIN_* em start.sh são apenas fallbacks para desenvolvimento
- Para produção, crie usuários via `npm run criar-usuario`

**Evolution API (WhatsApp Integration):**
- Credentials are managed exclusively via Replit Secrets for enhanced security
- Required secrets:
  - `API_KEY_EVOLUTION`: Global API key from Evolution API server
  - `URL_EVOLUTION`: Base URL of Evolution API server
  - `NOME_DA_INSTANCIA`: Instance name for WhatsApp connection
- Benefits: Credentials are encrypted, not exposed in code, and centrally managed
- Migration: System migrated from localStorage/database storage to environment variables (October 2025)