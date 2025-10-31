# Setup Completo - ExecutiveAI Pro no Replit

## ✅ STATUS ATUAL (30 de Outubro, 2025)

A plataforma está **100% configurada e funcionando**:
- ✅ Banco de dados PostgreSQL conectado
- ✅ Schema sincronizado (todas as tabelas criadas)
- ✅ Dependências instaladas
- ✅ Servidor rodando na porta 5000
- ✅ Deploy configurado para produção

## 🎯 PRÓXIMO PASSO OBRIGATÓRIO

**Criar usuário administrador para fazer login:**

```bash
npm run criar-usuario
```

Você será solicitado a informar:
- Email
- Nome
- Empresa (opcional)
- Senha (mínimo 6 caracteres)

## 📁 ESTRUTURA DO PROJETO

```
.
├── src/                           # Frontend React
│   ├── components/               # Componentes UI
│   ├── modules/
│   │   └── formulario/          # Módulo de formulários
│   │       ├── frontend/        # UI do formulário
│   │       ├── whatsapp/        # UI WhatsApp
│   │       └── shared/          # Schema do banco (db-schema.ts)
│   └── App.tsx                  # Aplicação principal
│
├── server/                       # Backend principal
│   ├── routes/                  # Rotas da API
│   ├── lib/                     # Serviços e utilidades
│   └── index.ts                 # Servidor Express
│
├── server_whatsapp/             # Servidor integrado (Express + Vite)
│   ├── index.ts                 # Entry point do servidor
│   ├── routes.ts                # Rotas WhatsApp
│   └── vite.ts                  # Configuração Vite
│
├── shared -> src/modules/formulario/shared/  # Symlink para schema
│
└── uploads/                     # Arquivos enviados
```

## 🔧 CONFIGURAÇÃO TÉCNICA

### Banco de Dados
- **Tipo:** PostgreSQL (Replit Database)
- **Schema:** `shared/db-schema.ts` (symlink)
- **ORM:** Drizzle
- **Comando sync:** `npm run db:push`

### Servidor
- **Porta:** 5000 (frontend + backend integrado)
- **Host:** 0.0.0.0
- **Framework:** Express + Vite
- **Entry Point:** `server_whatsapp/index.ts`

### Frontend
- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **UI:** shadcn/ui + Tailwind CSS
- **Roteamento:** React Router + Wouter

## 🚀 COMANDOS ESSENCIAIS

```bash
# Desenvolvimento
npm run dev                    # Inicia servidor (já configurado)
npm run criar-usuario         # Criar usuário admin

# Banco de dados
npm run db:push               # Sincronizar schema

# Build e produção
npm run build                 # Build do frontend
npm start                     # Servidor de produção
```

## 🔑 VARIÁVEIS DE AMBIENTE

### Obrigatórias (já configuradas)
- `DATABASE_URL` - PostgreSQL connection string (automático do Replit)

### Opcionais (configure em Tools → Secrets)
- `SUPABASE_URL` - URL do Supabase
- `SUPABASE_ANON_KEY` - Chave anônima do Supabase
- `API_KEY_EVOLUTION` - Chave da Evolution API (WhatsApp)
- `URL_EVOLUTION` - URL da Evolution API
- `NOME_DA_INSTANCIA` - Nome da instância WhatsApp

## 📊 ROTAS PRINCIPAIS

### Frontend
- `/` - Homepage
- `/admin` - Criar formulário
- `/formularios` - Lista de formulários
- `/whatsapp` - Dashboard WhatsApp
- `/dashboard` - Analytics

### API Backend
- `GET /api/auth/check-session` - Verificar sessão
- `GET /api/forms` - Listar formulários
- `POST /api/forms` - Criar formulário
- `GET /api/evolution/chats` - Conversas WhatsApp
- `POST /api/leads/sync-from-supabase` - Sincronizar leads

## 🛠️ TROUBLESHOOTING

### Servidor não inicia
```bash
npm install --legacy-peer-deps
npm run dev
```

### Erro de banco de dados
1. Verifique: `env | grep DATABASE_URL`
2. Se não existir, crie em Tools → Database
3. Execute: `npm run db:push`

### Não consigo fazer login
```bash
npm run criar-usuario
```

### Frontend não carrega
- Verifique se o servidor está rodando na porta 5000
- Acesse os logs em Tools → Logs

## 📝 ARQUIVOS IMPORTANTES

- `package.json` - Dependências e scripts
- `vite.config.ts` - Configuração do Vite (porta 5000, host 0.0.0.0)
- `drizzle.config.ts` - Configuração do Drizzle ORM
- `start.sh` - Script de inicialização
- `replit.md` - Documentação do projeto
- `README.md` - Visão geral do projeto

## 🎨 FEATURES PRINCIPAIS

1. **Plataforma de Formulários**
   - Editor drag-and-drop
   - Sistema de scoring
   - Templates personalizados

2. **WhatsApp Dashboard**
   - Gerenciamento de conversas
   - Etiquetas inteligentes
   - Integração Evolution API

3. **Autenticação**
   - Login com email/senha
   - JWT tokens
   - Suporte biométrico

4. **Multi-tenant**
   - Suporte a múltiplos clientes
   - Isolamento de dados

## ⚙️ DEPLOYMENT (PUBLICAR)

**Configuração já feita:**
- Build: `npm run build`
- Run: `npm start`
- Target: Autoscale (serverless)

**Para publicar:**
1. Clique em "Deploy" no Replit
2. O sistema fará build automático
3. A aplicação ficará disponível 24/7

## 📞 SUPORTE

Arquivos de referência:
- `README.md` - Documentação geral
- `replit.md` - Setup do Replit
- `CRIAR_USUARIO.md` - Guia de criação de usuário
- `CONFIGURACAO_EVOLUTION_API_SECRETS.md` - Config WhatsApp

---

**Tudo está pronto! Basta criar seu usuário admin e começar a usar.**
