# PortoPro - Plataforma de Trabalhadores Portuários

PortoPro é uma aplicação mobile completa desenvolvida em React Native + Expo no frontend e Node.js + Express no backend, focada em conectar trabalhadores portuários com oportunidades de emprego, gestão de certificados e desenvolvimento profissional.

## 📋 Visão Geral

### Funcionalidades Principais

1. **Autenticação & Perfil**: Login/Signup com autenticação JWT
2. **Home Dashboard**: Cards de acesso rápido às principais funções
3. **Vagas de Emprego**: Listagem e detalhes de vagas com filtros por localização
4. **Gerador de Currículo**: Criação automática de currículo com IA
5. **Gestão de Certificados**: Upload, listagem e alertas de vencimento
6. **Assistente IA**: Chat com IA para dúvidas profissionais
7. **Notificações**: Sistema de notificações para vagas e certificados
8. **Perfil do Usuário**: Edição de dados pessoais

## 🏗️ Arquitetura

### Frontend
- **Framework**: React Native + Expo
- **Linguagem**: TypeScript
- **Navegação**: React Navigation + Expo Router
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Design**: NativeWind + Tailwind
- **Ícones**: Lucide React Native

### Backend
- **Runtime**: Node.js
- **Framework**: Express
- **Linguagem**: TypeScript
- **ORM**: Prisma
- **Banco de Dados**: PostgreSQL
- **Autenticação**: JWT + bcrypt
- **IA**: OpenAI API

## 📦 Estrutura de Pastas

\`\`\`
PortoPro/
├── frontend/
│   ├── src/
│   │   ├── api/          # Clientes API
│   │   ├── components/   # Componentes reutilizáveis
│   │   ├── screens/      # Telas da aplicação
│   │   ├── store/        # Zustand stores
│   │   └── app/          # Configuração Expo Router
│   ├── app.json
│   ├── package.json
│   └── tsconfig.json
│
├── backend/
│   ├── src/
│   │   ├── api/
│   │   ├── middleware/   # Middlewares (auth, etc)
│   │   ├── routes/       # Rotas da API
│   │   ├── config/       # Configurações (DB, JWT)
│   │   ├── utils/        # Utilitários
│   │   ├── types/        # TypeScript types
│   │   ├── app.ts        # Aplicação Express
│   │   └── server.ts     # Entrada do servidor
│   ├── prisma/
│   │   └── schema.prisma # Esquema do banco
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
\`\`\`

## 🚀 Como Começar

### Prerequisites
- Node.js 18+
- PostgreSQL 13+
- npm ou yarn
- Expo CLI: `npm install -g expo-cli`
- Uma chave de API da OpenAI

### Backend Setup

1. **Clone e instale dependências**
   \`\`\`bash
   cd backend
   npm install
   \`\`\`

2. **Configure variáveis de ambiente**
   \`\`\`bash
   cp .env.example .env
   # Edite .env com suas credenciais PostgreSQL e OpenAI
   \`\`\`

3. **Configure o banco de dados**
   \`\`\`bash
   npm run prisma:migrate
   npm run prisma:generate
   \`\`\`

4. **Inicie o servidor**
   \`\`\`bash
   npm run dev
   \`\`\`
   O backend estará em `http://localhost:3000`

### Frontend Setup

1. **Clone e instale dependências**
   \`\`\`bash
   cd frontend
   npm install
   \`\`\`

2. **Configure variáveis de ambiente**
   Crie um arquivo `.env.local`:
   \`\`\`
   EXPO_PUBLIC_API_URL=http://localhost:3000/api
   \`\`\`

3. **Inicie o app**
   \`\`\`bash
   npm start
   \`\`\`
   - Pressione `i` para iOS ou `a` para Android

## 📱 Telas da Aplicação

### Autenticação
- **Login**: Login com email e senha
- **Signup**: Criação de nova conta

### Main (Tabs Navigation)
1. **Home** - Dashboard principal com cards de atalho
2. **Vagas** - Listagem de vagas com filtro (também inclui Gerador de Currículo)
3. **Certificados** - Gestão de certificados com alertas
4. **Chat** - Assistente IA para dúvidas
5. **Perfil** - Dados pessoais do usuário

## 🔌 Endpoints da API

### Autenticação
- `POST /api/auth/signup` - Criar conta
- `POST /api/auth/login` - Fazer login

### Usuários
- `GET /api/users/me` - Obter perfil
- `PUT /api/users/me` - Atualizar perfil

### Certificados
- `GET /api/certificates` - Listar certificados
- `POST /api/certificates` - Adicionar certificado
- `DELETE /api/certificates/:id` - Deletar certificado

### Vagas
- `GET /api/jobs` - Listar vagas (com filtros)
- `GET /api/jobs/:id` - Detalhes da vaga
- `POST /api/jobs/:id/apply` - Candidatar a vaga

### Cursos
- `GET /api/courses` - Listar cursos
- `GET /api/courses/:id` - Detalhes do curso

### Notificações
- `GET /api/notifications` - Listar notificações
- `PUT /api/notifications/:id/read` - Marcar como lido

### IA
- `POST /api/ai/chat` - Chat com assistente
- `GET /api/ai/chat/history` - Histórico do chat
- `POST /api/ai/generate-resume` - Gerar currículo

## 🗄️ Schema do Banco de Dados

### User
- id, email, password, fullName, phone, city, state, role, profileImage, bio

### Certificate
- id, userId, certificateName, issuer, issueDate, expirationDate, certificateImage, certificatePDF, certificateType, status

### Job
- id, title, description, company, salary, city, state, requirements, employmentType, experienceLevel

### JobApplication
- id, userId, jobId, status, appliedAt

### Course
- id, title, description, provider, price, duration, level, category

### Notification
- id, userId, title, message, type, relatedId, isRead

### AIChatMessage
- id, userId, message, response, context, createdAt

## 🔐 Segurança

- JWT tokens com expiração de 30 dias
- Senhas hasheadas com bcrypt
- CORS configurado
- Validação de entrada em todas as rotas
- Autenticação obrigatória para rotas protegidas

## 🎨 Design System

### Cores
- Primária: `#0066cc` (Azul Porto)
- Secundária: `#e8f0f8` (Azul Claro)
- Sucesso: `#2e7d32` (Verde)
- Aviso: `#e65100` (Laranja)
- Erro: `#c62828` (Vermelho)
- Fundo: `#f8f9fa` (Cinza Claro)

### Tipografia
- Heading: Fontweight 600-700
- Body: Fontweight 400-500
- Tamanho base: 14-16px

## 🚢 Deployment

### Backend (Vercel, Railway, Heroku)
1. Configure variáveis de ambiente
2. Conecte seu repositório Git
3. Escolha Node.js como runtime
4. Deploy automático

### Frontend (Expo Go, EAS Build)
\`\`\`bash
# Build para iOS/Android
eas build --platform all

# Submit para stores
eas submit --platform all
\`\`\`

## 📞 Suporte

Para questões ou bugs, abra uma issue no repositório.

## 📄 Licença

MIT
