# Como Criar Usuários no Sistema

Este documento explica como criar novos usuários para fazer login na aplicação.

## Método 1: Via Node.js (Recomendado - Mais Simples)

Execute o comando direto:

```bash
node criar-usuario.js
```

Este é o método mais simples e funciona sem dependências adicionais.

## Método 2: Via npm

Execute o comando:

```bash
npm run criar-usuario
```

## Método 3: Via npx tsx (Avançado)

```bash
npx tsx criar-usuario.ts
```

---

## Informações Solicitadas

O script irá solicitar as seguintes informações:
- **Email**: Email do usuário (será usado para login)
- **Nome**: Nome completo do usuário
- **Empresa**: Nome da empresa (opcional)
- **Senha**: Senha de acesso (mínimo 6 caracteres)
- **Confirmar senha**: Digite a senha novamente para confirmar

## Exemplo de Uso

```
$ node criar-usuario.js

╔══════════════════════════════════╗
║   CRIAR NOVO USUÁRIO - NEXUS     ║
╚══════════════════════════════════╝

Email: joao@empresa.com
Nome: João Silva
Empresa: Minha Empresa Ltda
Senha: ********
Confirmar senha: ********

🔐 Gerando hash da senha...
💾 Salvando usuário no banco de dados...

✅ Usuário criado com sucesso!

╔══════════════════════════════════╗
║     INFORMAÇÕES DO USUÁRIO       ║
╚══════════════════════════════════╝
📌 ID: 1
📧 Email: joao@empresa.com
👤 Nome: João Silva
🏢 Empresa: Minha Empresa Ltda
📦 Plano: PRO
👮 Função: admin
✅ Ativo: Sim

🔑 Use estas credenciais para fazer login!
🌐 Acesse a aplicação e faça login
```

## Informações Importantes

- **Senha**: Use uma senha forte com pelo menos 6 caracteres
- **Email**: Deve ser único no sistema (não pode haver dois usuários com o mesmo email)
- **Plano**: Por padrão, todos os usuários são criados com o plano "pro"
- **Role**: Todos os usuários são criados como "admin" por padrão
- **Hash da Senha**: A senha é criptografada com bcrypt antes de ser salva no banco de dados

## Troubleshooting

### Erro: "Já existe um usuário com este email!"
- Escolha outro email ou delete o usuário existente do banco de dados

### Erro: "A senha deve ter no mínimo 6 caracteres!"
- Use uma senha mais longa

### Erro: "As senhas não coincidem!"
- Digite a mesma senha nos dois campos

### Erro de conexão com banco de dados
- Verifique se o PostgreSQL está rodando
- Verifique se a variável `DATABASE_URL` está configurada corretamente

## Estrutura do Usuário no Banco

Os usuários são salvos na tabela `users` com os seguintes campos:

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  company_name TEXT DEFAULT 'Minha Empresa',
  plan_type TEXT DEFAULT 'pro',
  role TEXT DEFAULT 'admin',
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

## Ver Usuários Cadastrados

Para ver todos os usuários cadastrados, você pode acessar o banco de dados:

```sql
SELECT id, email, name, company_name, plan_type, active 
FROM users 
ORDER BY created_at DESC;
```

## Remover Usuário

Para remover um usuário do banco de dados:

```sql
DELETE FROM users WHERE email = 'usuario@email.com';
```
