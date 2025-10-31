# 🚀 Guia Rápido - Criar Login de Acesso

## ✅ Comando Pronto para Usar

```bash
node criar-usuario.js
```

**Nota Técnica:** O arquivo `criar-usuario.js` usa ES modules (import/export) compatível com `"type": "module"` no package.json.

## 📋 O que o script faz:

1. Solicita seus dados (email, nome, empresa, senha)
2. Valida as informações
3. Criptografa a senha com bcrypt
4. Salva no banco de dados PostgreSQL
5. Mostra as credenciais criadas

## 💡 Exemplo de Uso

```bash
~/workspace$ node criar-usuario.js

╔══════════════════════════════════╗
║   CRIAR NOVO USUÁRIO - NEXUS     ║
╚══════════════════════════════════╝

📧 Email: seu@email.com
👤 Nome: Seu Nome
🏢 Empresa (opcional): Sua Empresa
🔐 Senha: ******
🔐 Confirmar senha: ******

🔐 Gerando hash da senha...
💾 Salvando usuário no banco de dados...

✅ Usuário criado com sucesso!

╔══════════════════════════════════╗
║     INFORMAÇÕES DO USUÁRIO       ║
╚══════════════════════════════════╝
📌 ID: 1
📧 Email: seu@email.com
👤 Nome: Seu Nome
🏢 Empresa: Sua Empresa
📦 Plano: PRO
👮 Função: admin
✅ Ativo: Sim

🔑 Use estas credenciais para fazer login!
🌐 Acesse a aplicação e faça login
```

## 🔧 Outros Métodos

Se preferir, você também pode usar:

```bash
# Via NPM
npm run criar-usuario

# Via TSX (TypeScript)
npx tsx criar-usuario.ts
```

## ❗ Requisitos

- ✅ PostgreSQL Database configurado no Replit (Tools → Database)
- ✅ Schema sincronizado (`npm run db:push`)
- ✅ Variável DATABASE_URL configurada automaticamente pelo Replit

## 📖 Mais Informações

- Veja `CRIAR_USUARIO.md` para guia completo
- Veja `replit.md` para setup após fresh import
- Veja `README.md` para visão geral do projeto

---

**Arquivo:** `criar-usuario.js`  
**Localização:** Diretório raiz do projeto  
**Tipo:** CommonJS puro (funciona com Node.js sem compilação)
