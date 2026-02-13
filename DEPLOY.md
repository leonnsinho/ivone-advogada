# Guia de Deploy no Netlify

## 📋 Pré-requisitos

- Conta no [Netlify](https://www.netlify.com/)
- Acesso ao repositório GitHub `leonnsinho/ivone-advogada`

## 🚀 Passos para Deploy

### 1. Criar Novo Site no Netlify

1. Acesse [Netlify](https://app.netlify.com/)
2. Faça login com sua conta GitHub
3. Clique em **"Add new site"** → **"Import an existing project"**

### 2. Conectar Repositório

1. Selecione **"GitHub"** como provedor
2. Autorize o Netlify a acessar seus repositórios (se necessário)
3. Procure e selecione o repositório: `leonnsinho/ivone-advogada`

### 3. Configurar Build

As configurações já estão definidas no arquivo `netlify.toml`, mas você pode verificá-las:

- **Branch to deploy**: `main` (ou a branch principal)
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Node version**: 20 (definido em `.node-version`)

### 4. Deploy

1. Clique em **"Deploy site"**
2. Aguarde o processo de build e deploy (geralmente 2-3 minutos)
3. Seu site estará disponível em um URL temporário do Netlify

### 5. Configurar Domínio Customizado (Opcional)

1. No painel do Netlify, vá em **"Domain settings"**
2. Clique em **"Add custom domain"**
3. Digite seu domínio: `velasqueadvogados.com.br`
4. Siga as instruções para configurar os DNS

## ✅ Verificações Pós-Deploy

Após o deploy, verifique:

- [ ] Site carrega corretamente
- [ ] Imagens aparecem (logo, fotos)
- [ ] Meta tags SEO estão presentes (verificar código fonte)
- [ ] Navegação funciona (SPA routing)
- [ ] Formulário de contato funciona (se aplicável)
- [ ] Robots.txt acessível: `https://seu-site.netlify.app/robots.txt`
- [ ] Sitemap acessível: `https://seu-site.netlify.app/sitemap.xml`

## 🔄 Deploys Automáticos

Após a configuração inicial, o Netlify fará deploy automático sempre que:

- Houver push para a branch principal
- Houver merge de pull request

## 🛡️ Recursos de Segurança Incluídos

O `netlify.toml` inclui:

- Headers de segurança (X-Frame-Options, X-XSS-Protection, etc.)
- Cache otimizado para assets estáticos
- Redirects para SPA routing

## 📊 Monitoramento

Acesse o painel do Netlify para:

- Ver logs de deploy
- Monitorar analytics
- Configurar notificações
- Gerenciar variáveis de ambiente (se necessário)

## 🆘 Solução de Problemas

### Build falha

1. Verifique os logs no painel do Netlify
2. Execute `npm install && npm run build` localmente para reproduzir
3. Certifique-se de que todas as dependências estão em `package.json`

### Site mostra página 404

1. Verifique se o arquivo `_redirects` está em `dist/`
2. Confirme que `netlify.toml` está na raiz do projeto
3. Verifique se a configuração de redirects está correta

### Imagens não carregam

1. Verifique se as imagens estão em `public/`
2. Confirme que os caminhos nas referências são corretos
3. Execute build local e verifique se as imagens estão em `dist/`

## 📞 Suporte

Para problemas técnicos:
- [Documentação Netlify](https://docs.netlify.com/)
- [Comunidade Netlify](https://answers.netlify.com/)
- [Suporte Netlify](https://www.netlify.com/support/)
