# ⚡ Importação Rápida - Guia Express

**Use este guia para importar o projeto no Replit em 5 minutos.**

## 🎯 CHECKLIST RÁPIDO

Após importar do GitHub, execute **exatamente nesta ordem**:

### ✅ PASSO 1: Criar Database (30 segundos)
1. Tools → Database
2. Create Database → PostgreSQL
3. Espere aparecer DATABASE_URL

```bash
# Verificar:
env | grep DATABASE_URL
```

### ✅ PASSO 2: Criar Symlink (5 segundos)
```bash
ln -sf src/modules/formulario/shared shared
```

### ✅ PASSO 3: Instalar Dependências (2 minutos)
```bash
npm install --legacy-peer-deps
```

### ✅ PASSO 4: Sincronizar Database (10 segundos)
```bash
npm run db:push
```

### ✅ PASSO 5: Criar Usuário (30 segundos)
```bash
npm run criar-usuario
```
Preencha: email, nome, empresa, senha

### ✅ PASSO 6: Iniciar (automático)
O workflow já está configurado. Clique em **Run** ou:
```bash
npm run dev
```

## ✨ PRONTO!

Acesse a URL do Replit e faça login com as credenciais que você criou.

---

## 🔧 SE DER ERRO

### Erro: "Cannot find shared/db-schema.ts"
```bash
ln -sf src/modules/formulario/shared shared
```

### Erro: "DATABASE_URL not defined"
1. Tools → Database
2. Create PostgreSQL Database

### Erro: "peer dependencies"
```bash
npm install --legacy-peer-deps
```

### Erro: "Cannot login"
```bash
npm run criar-usuario
```

---

## 📝 CONFIGURAÇÕES OPCIONAIS

**Só configure se for usar estas features:**

### WhatsApp Real (Evolution API)
Tools → Secrets:
- `API_KEY_EVOLUTION`
- `URL_EVOLUTION`
- `NOME_DA_INSTANCIA`

### Formulários Supabase
Tools → Secrets:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

---

## 🚀 COMANDOS ÚTEIS

```bash
# Ver logs do servidor
npm run dev

# Criar mais usuários
npm run criar-usuario

# Resetar database (cuidado!)
npm run db:push

# Build para produção
npm run build

# Publicar (deploy)
Clique em "Deploy" no Replit
```

---

## 📦 ESTRUTURA MÍNIMA

```
✅ shared/ → symlink para src/modules/formulario/shared/
✅ node_modules/ → npm install
✅ DATABASE_URL → variável de ambiente
✅ users table → npm run db:push
✅ workflow → configurado na porta 5000
```

---

## ⏱️ TEMPO TOTAL: ~5 minutos

- Database: 30s
- Symlink: 5s
- npm install: 2min
- db:push: 10s
- criar-usuario: 30s
- Iniciar: automático

**Total de créditos: Mínimo necessário**

---

## 🎓 DICA PRO

**Depois da primeira importação, se precisar reimportar:**

1. Já sabe o fluxo = mais rápido
2. Use este documento = sem pensar
3. Execute os comandos em sequência = sem erro

**Não precisa entender tudo, só seguir os passos.**
