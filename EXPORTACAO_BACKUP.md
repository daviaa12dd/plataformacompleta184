# 📦 Exportação e Backup - Guia Completo

## 🎯 OBJETIVO

Este documento explica como fazer backup e exportar a plataforma de forma eficiente.

## 💾 O QUE FAZER BACKUP

### ✅ Obrigatório (código)
- Todo o código fonte (git)
- Documentação (README.md, replit.md, etc)
- Configurações (package.json, vite.config.ts, etc)

### ⚠️ Dados do usuário (separado)
- Database PostgreSQL (via Replit Database UI)
- Uploads (pasta uploads/)
- Secrets (anotar em lugar seguro)

## 📤 MÉTODO 1: Git Clone (Recomendado)

### Vantagens
- ✅ Código sempre atualizado
- ✅ Histórico de commits
- ✅ Fácil de versionar

### Como fazer
```bash
# No seu computador local:
git clone https://github.com/SEU_USUARIO/SEU_REPO.git
cd SEU_REPO
```

## 📤 MÉTODO 2: Download ZIP

### Via Replit
1. Tools → Files
2. Right-click na pasta raiz
3. Download

### Via GitHub
1. Acesse o repositório
2. Code → Download ZIP

## 💾 BACKUP DO BANCO DE DADOS

### Via Replit UI
1. Tools → Database
2. Clique no database PostgreSQL
3. Export → Download SQL

### Via Terminal (manual)
```bash
pg_dump $DATABASE_URL > backup.sql
```

**⚠️ Atenção:** O backup contém dados sensíveis!

## 📂 BACKUP DE UPLOADS

```bash
# Compactar pasta uploads
tar -czf uploads_backup.tar.gz uploads/

# Ou copiar manualmente via UI
```

## 🔐 SECRETS E VARIÁVEIS

**Anote em lugar SEGURO (gerenciador de senhas):**

### Obrigatórios
- DATABASE_URL (gerado pelo Replit)

### Opcionais
- SUPABASE_URL
- SUPABASE_ANON_KEY
- API_KEY_EVOLUTION
- URL_EVOLUTION
- NOME_DA_INSTANCIA
- JWT_SECRET
- SESSION_SECRET

**⚠️ NUNCA commite secrets no git!**

## 🔄 RESTAURAR DE BACKUP

### 1. Importar código (GitHub → Replit)
```
1. Replit → Import from GitHub
2. Selecionar repositório
3. Aguardar clone
```

### 2. Seguir IMPORTACAO_RAPIDA.md
```bash
# Criar symlink
ln -sf src/modules/formulario/shared shared

# Instalar deps
npm install --legacy-peer-deps

# Sync database
npm run db:push
```

### 3. Restaurar dados (opcional)
```bash
# Restaurar banco
psql $DATABASE_URL < backup.sql

# Restaurar uploads
tar -xzf uploads_backup.tar.gz
```

### 4. Configurar secrets
Tools → Secrets → Adicionar um por um

## 📋 CHECKLIST DE EXPORTAÇÃO

### Antes de excluir o Repl
- [ ] Git push do código atualizado
- [ ] Backup do database (SQL)
- [ ] Backup dos uploads
- [ ] Anotar todos os secrets
- [ ] Documentação atualizada
- [ ] Testar restauração em novo Repl (se possível)

## 🎯 ESTRATÉGIA EFICIENTE

### Para Desenvolvimento Contínuo
```
GitHub → Código (sempre atualizado)
Replit → Ambiente de execução
Backup manual → Database + Uploads (semanal)
```

### Para Migração
```
1. Clone do GitHub
2. Import no Replit
3. IMPORTACAO_RAPIDA.md (5 min)
4. Restaurar database (se necessário)
```

## 💡 DICAS IMPORTANTES

### Economize Créditos
1. **Use git como verdade absoluta** - Sempre commit/push
2. **Documente tudo** - Futuro você agradece
3. **IMPORTACAO_RAPIDA.md** - Siga este guia sempre
4. **Não refaça o que já está pronto** - Use os documentos

### Git Best Practices
```bash
# Sempre antes de sair
git add -A
git commit -m "Descrição clara do que mudou"
git push

# Verificar status
git status
```

### Não Incluir no Git
- `node_modules/` (já no .gitignore)
- `.env` ou secrets
- `uploads/` com dados reais
- `dist/` ou build files

## 🚨 CHECKLIST ANTES DE DELETAR

### ✅ Código Seguro
```bash
# Verificar último commit
git log -1

# Verificar se tudo foi pushed
git status

# Ver repositório remoto
git remote -v
```

### ✅ Dados Seguros
- Database exportado (.sql)
- Uploads backuped (.tar.gz)
- Secrets anotados

### ✅ Documentação
- README.md atualizado
- replit.md atualizado
- IMPORTACAO_RAPIDA.md testado

## 🔄 FLUXO IDEAL

```
DESENVOLVIMENTO
    ↓
Git Commit/Push (frequente)
    ↓
Database Backup (semanal)
    ↓
Testar exportação (mensal)
    ↓
PRONTO PARA MIGRAR
```

## 📞 RECUPERAÇÃO DE EMERGÊNCIA

### "Deletei sem fazer backup!"

Se o código está no GitHub:
1. ✅ Clone novamente
2. ✅ IMPORTACAO_RAPIDA.md
3. ✅ Recriar database schema
4. ❌ Dados antigos perdidos (se não fez backup)

### "Perdi os secrets!"

- Supabase: Login no console e copiar
- Evolution API: Pedir de novo do provider
- DATABASE_URL: Replit gera automático

---

## 🎓 RESUMO EXECUTIVO

**Para nunca perder nada:**

1. **Git push** sempre que fizer mudanças
2. **Backup database** toda semana
3. **Anotar secrets** em gerenciador de senhas
4. **Testar IMPORTACAO_RAPIDA.md** uma vez

**Tempo de recuperação:** 5 minutos seguindo IMPORTACAO_RAPIDA.md

**Custo:** Mínimo de créditos (só setup básico)

---

**Tudo documentado. Você está seguro para deletar e reimportar quando precisar.**
