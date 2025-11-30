# Guia de Deployment

## Deploy no Vercel

### Pré-requisitos
- Projeto no GitHub
- Conta no Vercel
- Projeto Supabase criado

### Passo a Passo

1. **Conectar GitHub no Vercel**
   - Vá para vercel.com/new
   - Authorize GitHub
   - Selecione o repositório

2. **Configurar Environment Variables**
   - No Vercel Dashboard, vá para Settings > Environment Variables
   - Adicione:
     \`\`\`
     NEXT_PUBLIC_SUPABASE_URL=seu-url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon
     OPENAI_API_KEY=sua-chave-openai
     \`\`\`

3. **Deploy**
   - Clique em "Deploy"
   - Aguarde a build terminar
   - Seu app estará live em `https://[seu-projeto].vercel.app`

### Próximos Deploys

Cada push para main faz auto-deploy. Para desabilitar:
- Settings > Git > Uncheck "Automatic Deployments"

### Monitorar Performance

- Vá para Analytics
- Veja Core Web Vitals
- Otimize conforme necessário

## Troubleshooting

### Build falha
- Verifique o log de build no Vercel
- Execute `npm run build` localmente

### Erro 500
- Verifique environment variables
- Veja logs em `vercel logs`

### Database connection error
- Confirme URL e chave do Supabase
- Teste conectividade local
