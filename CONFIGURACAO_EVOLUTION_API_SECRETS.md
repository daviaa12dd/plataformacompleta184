# 🔐 Configuração Evolution API - Secrets do Replit

## ✅ O Que Você Precisa

Para conectar suas conversas reais do WhatsApp, você precisa configurar **3 Secrets** no Replit com as credenciais do seu servidor Evolution API.

---

## 📋 Secrets Necessários

### 1. **API_KEY_EVOLUTION**
**O que é:** Chave de API global do seu servidor Evolution API

**Onde encontrar:**
- No arquivo `.env` do seu servidor Evolution API
- Procure por `AUTHENTICATION_API_KEY`
- É uma string alfanumérica longa

**Exemplo:**
```
10414D921BD3-4EC3-A745-AC2EBB189044
```

---

### 2. **URL_EVOLUTION**
**O que é:** URL completa do seu servidor Evolution API

**Formato:**
```
http://SEU-IP:PORTA
```

**Exemplo:**
```
http://103.199.187.145:8080
```

**Notas:**
- ✅ Inclua o protocolo (`http://` ou `https://`)
- ✅ Inclua a porta (geralmente `8080` ou `443`)
- ❌ NÃO adicione barra no final

---

### 3. **NOME_DA_INSTANCIA**
**O que é:** Nome exato da instância WhatsApp no Evolution API

**Onde encontrar:**
- No Evolution API Manager, procure o nome da sua instância
- É o nome que você deu ao criar a conexão WhatsApp

**Exemplo:**
```
nexus intelligence
```
ou
```
minha-empresa
```

**Notas:**
- ⚠️ Deve ser **exatamente igual** ao nome no Evolution API
- ⚠️ Respeite maiúsculas/minúsculas
- ⚠️ Inclua espaços se houver

---

## 🚀 Como Configurar no Replit

### Passo 1: Acessar Secrets
1. No Replit, vá em **Tools → Secrets**
2. Ou clique no ícone de 🔒 no painel lateral

### Passo 2: Adicionar Cada Secret
Para cada um dos 3 secrets:

1. Clique em **"+ New Secret"**
2. Em **Key**, digite exatamente:
   - `API_KEY_EVOLUTION`
   - `URL_EVOLUTION`
   - `NOME_DA_INSTANCIA`
3. Em **Value**, cole o valor correto
4. Clique em **Add Secret**

### Passo 3: Verificar
Após adicionar os 3 secrets, você deve ver:

```
🔒 API_KEY_EVOLUTION     ••••••••
🔒 URL_EVOLUTION         ••••••••
🔒 NOME_DA_INSTANCIA     ••••••••
```

### Passo 4: Reiniciar o Servidor
```bash
# No shell do Replit, reinicie o servidor
npm run dev
```

Ou clique no botão **Stop** e depois **Run**.

---

## 🧪 Como Testar

### Método 1: Via Interface Web
1. Acesse `/whatsapp` na aplicação
2. Clique em **Settings** (⚙️)
3. Clique em **Testar Conexão**
4. Você deve ver:
   - ✅ **"WhatsApp Conectado"** se tudo estiver OK
   - ⚠️ **"WhatsApp Desconectado"** se precisa escanear QR Code
   - ❌ **"Erro"** se as credenciais estiverem incorretas

### Método 2: Via API
```bash
# Testar se credenciais estão carregadas
curl http://localhost:5000/api/evolution/status
```

### Método 3: Via Logs do Servidor
```bash
# Ver se as credenciais foram carregadas
grep "Evolution API" /tmp/logs/dev_*.log
```

Se ver a mensagem:
- ❌ `"Evolution API não configurado"` → Secrets faltando
- ✅ Sem mensagens de erro → Secrets OK!

---

## 📱 Como Usar Após Configurar

### Ver Conversas Reais
1. Acesse `/whatsapp`
2. Suas conversas do WhatsApp Business aparecerão automaticamente
3. Você verá:
   - Lista de contatos
   - Histórico de mensagens
   - Etiquetas de status

### Enviar Mensagens
1. Clique em uma conversa
2. Digite sua mensagem
3. Pressione Enter
4. A mensagem será enviada via WhatsApp real!

### Receber Mensagens
- Mensagens recebidas aparecem automaticamente
- Sistema atualiza em tempo real
- Notificações aparecem na interface

---

## ❗ Problemas Comuns

### "Evolution API não configurado"
**Causa:** Um ou mais Secrets faltando

**Solução:**
1. Verifique os 3 Secrets em Tools → Secrets
2. Certifique-se que os nomes estão exatos:
   - `API_KEY_EVOLUTION` (não API_KEY)
   - `URL_EVOLUTION` (não URL)
   - `NOME_DA_INSTANCIA` (não NOME_DA_INSTÂNCIA com acento)

### "WhatsApp Desconectado"
**Causa:** Secrets configurados, mas WhatsApp não conectado no Evolution API

**Solução:**
1. Acesse o Evolution API Manager
2. Encontre sua instância
3. Clique em "Conectar"
4. Escaneie o QR Code com seu WhatsApp Business

### "Evolution API error: 401 Unauthorized"
**Causa:** API Key incorreta

**Solução:**
1. Verifique o `.env` do servidor Evolution API
2. Procure `AUTHENTICATION_API_KEY`
3. Atualize o Secret `API_KEY_EVOLUTION` no Replit
4. Reinicie o servidor

### "fetch failed"
**Causa:** URL incorreta ou servidor inacessível

**Solução:**
1. Verifique se o servidor Evolution está rodando
2. Teste a URL no navegador: `http://sua-url:8080`
3. Verifique firewall/rede
4. Atualize o Secret `URL_EVOLUTION`

### "Instance not found"
**Causa:** Nome da instância incorreto

**Solução:**
1. Acesse Evolution API Manager
2. Copie o nome EXATO da instância
3. Atualize o Secret `NOME_DA_INSTANCIA`
4. Reinicie o servidor

---

## 🔄 Na Próxima Exportação/Importação

Ao exportar o projeto para outro Replit ou repositório:

### O Que Está no Código (Incluído Automaticamente)
✅ Todo o código de integração Evolution API
✅ Rotas e endpoints configurados
✅ Interface de configuração
✅ Sistema de mensagens e conversas
✅ Documentação completa

### O Que Você Precisa Fazer Manualmente
1. **Adicionar os 3 Secrets** no novo Replit:
   - `API_KEY_EVOLUTION`
   - `URL_EVOLUTION`
   - `NOME_DA_INSTANCIA`

2. **Reiniciar o servidor:**
   ```bash
   npm run dev
   ```

3. **Testar a conexão:**
   - Acesse `/whatsapp`
   - Clique em Settings
   - Teste a conexão

**Pronto!** Tudo funcionará automaticamente.

---

## 📚 Arquivos Relacionados

- `server/lib/evolutionApi.ts` - Funções de integração
- `server/routes/evolution.ts` - Rotas da API
- `GUIA_RAPIDO_EVOLUTION_API.md` - Guia visual completo
- `TESTE_EVOLUTION_API.md` - Testes exaustivos

---

## ✨ Recursos Disponíveis

Após configurar, você terá acesso a:

- ✅ **Conversas em tempo real**
- ✅ **Envio de mensagens** (texto, áudio, imagem, vídeo)
- ✅ **Recebimento de mensagens**
- ✅ **Etiquetas automáticas** baseadas em status de formulário
- ✅ **Histórico completo** de conversas
- ✅ **QR Code** para conexão/reconexão
- ✅ **Status de conexão** em tempo real

---

**Desenvolvido com ❤️ | Documentado para futuras importações ✅**
