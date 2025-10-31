#!/usr/bin/env node

/**
 * Script para criar usuários via linha de comando
 * Uso: node criar-usuario.js
 */

import readline from 'readline';
import bcrypt from 'bcryptjs';
import { Pool } from './pg-wrapper';
import { drizzle } from 'drizzle-orm/node-postgres';
import { users } from './shared/db-schema';
import { eq } from 'drizzle-orm';

// Configurar conexão com o banco
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
const db = drizzle(pool);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function criarUsuario() {
  try {
    console.log('\n=== Criar Novo Usuário ===\n');

    // Coletar informações do usuário
    const email = await question('Email: ');
    const nome = await question('Nome: ');
    const empresa = await question('Empresa: ');
    const senha = await question('Senha: ');
    const senhaConfirm = await question('Confirmar senha: ');

    // Validações básicas
    if (!email || !nome || !senha) {
      console.error('\n❌ Erro: Email, nome e senha são obrigatórios!');
      process.exit(1);
    }

    if (senha !== senhaConfirm) {
      console.error('\n❌ Erro: As senhas não coincidem!');
      process.exit(1);
    }

    if (senha.length < 6) {
      console.error('\n❌ Erro: A senha deve ter no mínimo 6 caracteres!');
      process.exit(1);
    }

    // Verificar se usuário já existe
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existingUser.length > 0) {
      console.error('\n❌ Erro: Já existe um usuário com este email!');
      process.exit(1);
    }

    // Hash da senha
    console.log('\n🔐 Gerando hash da senha...');
    const passwordHash = await bcrypt.hash(senha, 10);

    // Criar usuário no banco
    console.log('💾 Salvando usuário no banco de dados...');
    const [newUser] = await db
      .insert(users)
      .values({
        email: email.toLowerCase().trim(),
        name: nome.trim(),
        passwordHash: passwordHash,
        companyName: empresa?.trim() || 'Minha Empresa',
        planType: 'pro',
        role: 'admin',
        active: true
      })
      .returning();

    console.log('\n✅ Usuário criado com sucesso!');
    console.log('\n📋 Informações do usuário:');
    console.log(`   ID: ${newUser.id}`);
    console.log(`   Email: ${newUser.email}`);
    console.log(`   Nome: ${newUser.name}`);
    console.log(`   Empresa: ${newUser.companyName}`);
    console.log(`   Plano: ${newUser.planType}`);
    console.log(`   Ativo: ${newUser.active ? 'Sim' : 'Não'}`);
    console.log('\n🔑 Use estas credenciais para fazer login no sistema.');
    console.log('\n');

  } catch (error) {
    console.error('\n❌ Erro ao criar usuário:', error.message);
    await pool.end();
    process.exit(1);
  } finally {
    rl.close();
    await pool.end();
    process.exit(0);
  }
}

// Executar
criarUsuario();
