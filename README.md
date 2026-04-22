# Claudio Maciel CRM · Guia de Deploy

## Deploy na Vercel (gratuito, 10 minutos)

### Passo 1 — Criar conta GitHub (se não tiver)
1. Acesse https://github.com
2. Crie uma conta gratuita

### Passo 2 — Fazer upload do projeto
1. Em https://github.com, clique em **"New repository"**
2. Nome: `claudio-maciel-crm`
3. Clique em **"Create repository"**
4. Na próxima tela, clique em **"uploading an existing file"**
5. Arraste a pasta **inteira** deste projeto para a área de upload
6. Clique em **"Commit changes"**

### Passo 3 — Deploy na Vercel
1. Acesse https://vercel.com
2. Clique em **"Sign up"** → faça login com a conta GitHub
3. Clique em **"Add New Project"**
4. Selecione o repositório `claudio-maciel-crm`
5. Clique em **"Deploy"**
6. Aguarde ~2 minutos

### Passo 4 — Sua URL
Após o deploy, a Vercel vai gerar uma URL tipo:
`https://claudio-maciel-crm.vercel.app`

Essa é a URL permanente do app. Funciona no celular, tablet e desktop.

---

## Adicionar como atalho no celular

### iPhone (iOS)
1. Abra a URL no Safari (importante: usar Safari)
2. Toque no ícone de compartilhar (quadrado com seta)
3. Role e toque em **"Adicionar à Tela de Início"**
4. Nomeie como **"CM CRM"** e confirme
5. Aparece como app na tela inicial

### Android
1. Abra a URL no Chrome
2. Toque nos três pontos (menu) no canto superior direito
3. Toque em **"Adicionar à tela inicial"**
4. Confirme

---

## Domínio personalizado (opcional)
Na Vercel, você pode conectar um domínio próprio como `crm.claudiomaciel.com`.
Acesse: Vercel → Seu projeto → Settings → Domains.

---

## Dados e privacidade
Os dados são salvos no **localStorage do navegador de cada dispositivo**.
Cada dispositivo (celular Claudio, celular Kaline) tem seus próprios dados.

Para dados compartilhados em tempo real entre dispositivos, o próximo passo seria
adicionar um banco de dados (Firebase ou Supabase — ambos gratuitos no tier básico).
