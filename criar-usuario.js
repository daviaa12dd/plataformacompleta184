#!/usr/bin/env node

/**
 * Script para criar usuários via linha de comando
 * Uso: node criar-usuario.js
 */

import readline from 'readline/promises';
import bcrypt from 'bcryptjs';
import pg from 'pg';
import { stdin as input, stdout as output } from 'process';

async function criarUsuario() {
  const rl = readline.createInterface({ input, output });

  try {
    console.log('\n╔══════════════════════════════════╗');
    console.log('║   CRIAR NOVO USUÁRIO - NEXUS     ║');
    console.log('╚══════════════════════════════════╝\n');

    const email = await rl.question('📧 Email: ');
    const nome = await rl.question('👤 Nome: ');
    const empresa = await rl.question('🏢 Empresa (opcional): ');
    const senha = await rl.question('🔐 Senha: ');
    const senhaConfirm = await rl.question('🔐 Confirmar senha: ');

    if (!email || !nome || !senha) {
      console.error('\n❌ Erro: Email, nome e senha são obrigatórios!');
      process.exit(1);
    }

    if (senha !== senhaConfirm) {
      console.error('\n❌ Erro: As senhas não coincidem!');
      process.exit(1);
    }

    if (senha.length < 6) {
      console.error('\n❌ Erro: A senha deve ter no mínimo 6 caractores!');
      process.exit(1);
    }

    if (!process.env.DATABASE_URL) {
      console.error('\n❌ Erro: DATABASE_URL não configurada!');
      console.error('💡 Dica: Crie um PostgreSQL database em Tools → Database no Replit');
      process.exit(1);
    }

    const pool = new pg.Pool({
      connectionString: process.env.DATABASE_URL
    });

    const checkResult = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email.toLowerCase().trim()]
    );

    if (checkResult.rows.length > 0) {
      console.error('\n❌ Erro: Já existe um usuário com este email!');
      await pool.end();
      process.exit(1);
    }

    console.log('\n🔐 Gerando hash da senha...');
    const passwordHash = await bcrypt.hash(senha, 10);

    console.log('💾 Salvando usuário no banco de dados...');
    
    const result = await pool.query(
      `INSERT INTO users (email, name, password_hash, company_name, plan_type, role, active)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, email, name, company_name, plan_type, role, active`,
      [
        email.toLowerCase().trim(),
        nome.trim(),
        passwordHash,
        empresa?.trim() || 'Minha Empresa',
        'pro',
        'admin',
        true
      ]
    );

    const newUser = result.rows[0];

    console.log('\n✅ Usuário criado com sucesso!');
    console.log('\n╔══════════════════════════════════╗');
    console.log('║     INFORMAÇÕES DO USUÁRIO       ║');
    console.log('╚══════════════════════════════════╝');
    console.log(`📌 ID: ${newUser.id}`);
    console.log(`📧 Email: ${newUser.email}`);
    console.log(`👤 Nome: ${newUser.name}`);
    console.log(`🏢 Empresa: ${newUser.company_name}`);
    console.log(`📦 Plano: ${newUser.plan_type.toUpperCase()}`);
    console.log(`👮 Função: ${newUser.role}`);
    console.log(`✅ Ativo: ${newUser.active ? 'Sim' : 'Não'}`);
    console.log('\n🔑 Use estas credenciais para fazer login!');
    console.log('🌐 Acesse a aplicação e faça login\n');

    await pool.end();
    rl.close();
    process.exit(0);

  } catch (error) {
    console.error('\n❌ Erro ao criar usuário:', error.message);
    rl.close();
    process.exit(1);
  }
}

criarUsuario();
