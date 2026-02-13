# Projeto Ivone Advogada

Site institucional para o escritório Velasque & Osório Advogados Associados.

## 🚀 Deploy no Netlify

Este projeto está configurado para deploy automático no Netlify.

### Configuração Inicial

1. Acesse [Netlify](https://www.netlify.com/) e faça login
2. Clique em "Add new site" > "Import an existing project"
3. Conecte sua conta do GitHub
4. Selecione o repositório `leonnsinho/ivone-advogada`
5. Configure as opções de build:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Base directory**: (deixe em branco)
6. Clique em "Deploy site"

### Deploy Automático

Após a configuração inicial, o Netlify irá fazer deploy automaticamente sempre que houver um push para a branch principal.

### Configurações Incluídas

- ✅ **SPA Routing**: Configurado em `netlify.toml` e `public/_redirects`
- ✅ **Headers de Segurança**: X-Frame-Options, X-XSS-Protection, etc.
- ✅ **Cache Otimizado**: Assets estáticos com cache de longa duração
- ✅ **SEO Completo**: Meta tags, Open Graph, Schema.org

## 💻 Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build de produção
npm run build

# Preview do build local
npm run preview
```

## 📋 Sistema de Backup

### Arquivos do Sistema
- `backup.bat` - Script de backup automatizado
- `restaurar.bat` - Script de restauração
- `.gitignore` - Exclusões do Git

### Como Usar
1. **Fazer Backup**: Execute `backup.bat`
2. **Restaurar**: Execute `restaurar.bat`

Sistema implementado em: 19/09/2025 
