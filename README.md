# ExecutiveAI Pro - Plataforma Dual

Sistema integrado que combina plataforma de formulários com qualificação de leads e dashboard WhatsApp em tempo real.

**Status:** ✅ 100% Funcional | Totalmente Integrado | Pronto para Produção  
**Versão:** 2.2.0

---

## 📚 DOCUMENTAÇÃO COMPLETA

**→ [IMPORTACAO_RAPIDA.md](IMPORTACAO_RAPIDA.md)** - ⚡ Setup em 5 minutos (RECOMENDADO)  
**→ [INDICE_DOCUMENTACAO.md](INDICE_DOCUMENTACAO.md)** - 📖 Índice de todos os documentos  
**→ [ARQUITETURA.md](ARQUITETURA.md)** - 🏗️ Estrutura técnica completa  
**→ [EXPORTACAO_BACKUP.md](EXPORTACAO_BACKUP.md)** - 💾 Backup e migração  

---

## 🚀 INÍCIO RÁPIDO

### Setup Após Importação no Replit

```bash
# 1. Instalar dependências
npm install --legacy-peer-deps

# 2. Sincronizar schema do banco
npm run db:push

# 3. Criar usuário para login
npm run criar-usuario

# 4. Iniciar servidor
npm run dev
```

**Secrets Opcionais do Replit (Tools → Secrets):**

**Para WhatsApp Real (Evolution API):**
- `API_KEY_EVOLUTION` - Chave global do servidor Evolution API
- `URL_EVOLUTION` - URL completa (ex: http://103.199.187.145:8080)
- `NOME_DA_INSTANCIA` - Nome exato da instância WhatsApp

**Para Formulários (Supabase):**
- `SUPABASE_URL` - URL do seu projeto Supabase
- `SUPABASE_ANON_KEY` - Chave anônima do Supabase

📖 **Guia Completo:** Veja `CONFIGURACAO_EVOLUTION_API_SECRETS.md` para instruções detalhadas

### Criar Usuários para Login

Para criar usuários que podem acessar o sistema:

**Comando Recomendado:**
```bash
node criar-usuario.js
```

**Ou via NPM:**
```bash
npm run criar-usuario
```

**Alternativa CommonJS:**
```bash
node criar-usuario.cjs
```

O script irá solicitar: email, nome, empresa (opcional) e senha.

**Arquivos Disponíveis:**
- `criar-usuario.js` - ES modules (import/export), compatível com package.json
- `criar-usuario.cjs` - CommonJS (require), funciona em qualquer situação
- `criar-usuario.ts` - TypeScript, executado via `npm run criar-usuario`

**Documentação Completa:**
- `CRIAR_USUARIO.md` - Guia detalhado com troubleshooting
- `GUIA_RAPIDO_LOGIN.md` - Referência rápida
- `replit.md` - Setup completo pós-importação

---

## ✨ Funcionalidades Principais

### 📋 Plataforma de Formulários
- Criação de formulários drag-and-drop
- Sistema de scoring e qualificação de leads
- Páginas de conclusão personalizadas
- Templates de design prontos
- Analytics e relatórios em tempo real

### 💬 WhatsApp Dashboard
- Gerenciador de conversas WhatsApp
- Integração com Evolution API
- Envio de texto, imagens, áudios, vídeos
- Etiquetas em tempo real mostrando estágio do cliente
- Modo demo (sem necessidade de API real)

### 🏷️ Sistema de Etiquetas Inteligente

| Etiqueta | Status | Significado |
|----------|--------|-------------|
| ✅ Aprovado | Verde | Completou formulário e foi aprovado |
| ❌ Não Aprovado | Cinza | Completou formulário mas não foi aprovado |
| 📊 Em Análise | Azul | Formulário completo aguardando aprovação |
| ⏳ Incompleto | Laranja | Iniciou mas não terminou |
| 👀 Visualizou | Amarelo | Abriu o link mas não começou |
| 📧 Aguardando | Amarelo claro | Link enviado mas não visualizou |
| ❓ Não fez | Cinza claro | Sem registro de formulário |

---

## 🏗️ Stack Tecnológica

**Frontend:**
- React 18.3.1 + TypeScript 5.8.3
- Vite 5.4.19
- shadcn/ui (54 componentes)
- Tailwind CSS 3.4.17

**Backend:**
- Node.js 20.x
- Express 5.1.0
- PostgreSQL (Replit Database)
- Drizzle ORM 0.44.6

**Integrações:**
- Supabase (formulários)
- Evolution API (WhatsApp)

---

## 📁 Estrutura do Projeto

```
.
├── client/src/              # Frontend React
│   ├── components/          # Componentes UI
│   ├── pages/              # Páginas de formulários
│   └── whatsapp-platform/  # Dashboard WhatsApp
├── server/                  # Backend Express
│   ├── index.ts            # Servidor principal
│   ├── routes.ts           # Rotas da API
│   └── db.ts               # Conexão PostgreSQL
├── shared/
│   └── db-schema.ts        # Schema Drizzle (37 tabelas)
├── README.md               # Este arquivo
├── replit.md              # Documentação Replit
└── start.sh               # Script de inicialização
```

---

## 🔌 Endpoints Principais da API

### Formulários
```
GET    /api/forms              # Listar formulários
POST   /api/forms              # Criar formulário
GET    /api/forms/:id          # Obter formulário
PUT    /api/forms/:id          # Atualizar formulário
POST   /api/submissions        # Enviar resposta
```

### Leads (Sincronização Supabase)
```
POST   /api/leads/sync-from-supabase  # Sincronização crítica
GET    /api/leads/status/:phone       # Status do lead
GET    /api/leads                     # Listar todos os leads
```

### WhatsApp (Evolution API)
```
GET    /api/evolution/chats            # Listar conversas
POST   /api/evolution/send-message     # Enviar mensagem
POST   /api/evolution/send-media       # Enviar mídia
```

---

## 🎨 Rotas Frontend

| Rota | Descrição |
|------|-----------|
| `/` | Homepage de formulários |
| `/admin` | Criar/editar formulário |
| `/formularios` | Lista de formulários |
| `/dashboard` | Analytics e relatórios |
| `/whatsapp` | Dashboard WhatsApp |
| `/whatsapp/settings` | Configurar Evolution API |
| `/form/:id` | Visualizar formulário |

---

## ⚙️ Configuração

### 1. Secrets Obrigatórios (Replit)

Configure em **Tools → Secrets**:

```
SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_ANON_KEY=eyJhbGci...
```

### 2. Database PostgreSQL

O Replit cria automaticamente quando você vai em **Tools → Database**.

### 3. Configurar Evolution API (Opcional)

1. Acesse `/whatsapp/settings`
2. Preencha:
   - **API URL**: URL da sua Evolution API
   - **API Key**: Sua chave API
   - **Instance**: Nome da instância WhatsApp
3. Clique em "Save" e depois "Test Connection"

---

## 🚦 Como Testar

### 1. Testar Formulários

```bash
# 1. Acesse /admin e crie um formulário
# 2. Acesse /formularios e copie o link
# 3. Preencha o formulário
# 4. Veja os dados em /dashboard
```

### 2. Testar Etiquetas WhatsApp

```bash
# 1. Execute a sincronização:
curl -X POST http://localhost:5000/api/leads/sync-from-supabase

# 2. Acesse /whatsapp
# 3. Veja as etiquetas aparecerem automaticamente
```

---

## 🛠️ Scripts Disponíveis

```bash
npm run dev          # Inicia servidor de desenvolvimento
npm start            # Inicia servidor de produção
npm run build        # Build do frontend
npm run db:push      # Sincroniza schema do banco
```

---

## 🐛 Troubleshooting

### Servidor não inicia
```bash
npm install --legacy-peer-deps
npm run dev
```

### Database não conecta
Configure PostgreSQL em **Tools → Database**

### Formulários não carregam
Configure Supabase em **Tools → Secrets**

---

## 🔐 Login Padrão

Credenciais configuradas em `start.sh`:
- **Email:** `daviemericko@gmail.com`
- **Senha:** Configurada via hash no start.sh
- **Plano:** Pro

---

## 📖 Documentação Adicional

- **replit.md** - Configurações específicas do Replit
- **SETUP_INICIAL.md** - Guia completo de setup

---

## 📝 Licença

Proprietary - Todos os direitos reservados

---

**Desenvolvido para funcionar perfeitamente no Replit!** 🚀
