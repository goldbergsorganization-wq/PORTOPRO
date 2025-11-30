# Guia de Setup Detalhado do PortoPro

## 1. Preparação do Ambiente

### Instale as ferramentas necessárias

\`\`\`bash
# Node.js (versão 18+)
node --version

# npm
npm --version

# PostgreSQL (se não tiver instalado)
# macOS: brew install postgresql
# Windows: https://www.postgresql.org/download/windows/
# Linux: sudo apt-get install postgresql postgresql-contrib
\`\`\`

## 2. Setup do Backend

### Passo 1: Clonar e instalar
\`\`\`bash
cd backend
npm install
\`\`\`

### Passo 2: Configurar banco de dados
\`\`\`bash
# Criar banco de dados PostgreSQL
createdb portopro

# Ou via psql:
psql
CREATE DATABASE portopro;
\`\`\`

### Passo 3: Variáveis de ambiente
Crie `backend/.env`:
\`\`\`env
DATABASE_URL="postgresql://seu_usuario:sua_senha@localhost:5432/portopro"
JWT_SECRET="sua_chave_secreta_aqui_minimo_32_caracteres"
OPENAI_API_KEY="sk-sua_chave_openai"
PORT=3000
NODE_ENV="development"
\`\`\`

### Passo 4: Migrations
\`\`\`bash
npm run prisma:migrate
npm run prisma:generate
\`\`\`

### Passo 5: Iniciar backend
\`\`\`bash
npm run dev
\`\`\`

Você verá:
\`\`\`
PortoPro backend running on port 3000
Database connected successfully
\`\`\`

## 3. Setup do Frontend

### Passo 1: Instalar Expo CLI
\`\`\`bash
npm install -g expo-cli
\`\`\`

### Passo 2: Instalar dependências
\`\`\`bash
cd frontend
npm install
\`\`\`

### Passo 3: Configurar variáveis de ambiente
Crie `frontend/.env.local`:
\`\`\`env
EXPO_PUBLIC_API_URL=http://localhost:3000/api
\`\`\`

### Passo 4: Iniciar app
\`\`\`bash
npm start
\`\`\`

A saída será algo como:
\`\`\`
Press ? │ show all commands
Press a │ open Android
Press i │ open iOS
Press w │ open web
Press r │ reload
Press m │ toggle menu
\`\`\`

### Passo 5: Testar em dispositivo/emulador
- **iOS Simulator**: Pressione `i`
- **Android Emulator**: Pressione `a` (certifique-se que está rodando)
- **Expo Go**: Escaneie o QR code com o aplicativo Expo Go

## 4. Criar Dados de Teste

### Login de Teste

Execute esta query no PostgreSQL para criar um usuário de teste:

\`\`\`sql
-- Criar usuário teste
INSERT INTO "User" (id, email, password, "fullName", role)
VALUES (
  'test-user-1',
  'teste@portopro.com',
  '$2b$10$YJr8XHH3sOqW8sV3K4Q.HuM3xfxJ1X0xF1ZqQp.OqW7a0j9mj1ZUe', -- senha: "senha123"
  'João da Silva',
  'worker'
);

-- Criar vagas de exemplo
INSERT INTO "Job" (id, title, description, company, salary, city, state, "employmentType", "experienceLevel")
VALUES
(
  'job-1',
  'Operador de Empilhadeira',
  'Procuramos operador experiente de empilhadeira para trabalho em porto.',
  'Porto Seguro Ltda',
  5000,
  'Santos',
  'SP',
  'CLT',
  'intermediary'
);
\`\`\`

## 5. Verificação de Conexão

### Backend
\`\`\`bash
curl http://localhost:3000/health
# Resposta esperada: {"status":"ok"}
\`\`\`

### Frontend
Se o app abrir sem erros, a conexão está funcionando.

## 6. Troubleshooting

### "Cannot find module 'prisma'"
\`\`\`bash
cd backend
npm install
npm run prisma:generate
\`\`\`

### "connect ECONNREFUSED 127.0.0.1:5432"
- PostgreSQL não está rodando
- Verifique: `brew services list` (macOS) ou verificar Services (Windows)

### "OPENAI_API_KEY not found"
- Edite `backend/.env` com sua chave OpenAI
- Obtenha em: https://platform.openai.com/api-keys

### App não conecta com backend
- Verifique se backend está rodando: `http://localhost:3000/health`
- Verifique URL em `frontend/.env.local`
- No iOS, pode precisar editar para IP local em vez de localhost

### "Port 3000 already in use"
\`\`\`bash
# Encontre o processo usando a porta
lsof -i :3000

# Mate o processo
kill -9 <PID>

# Ou use outra porta
PORT=3001 npm run dev
\`\`\`

## 7. Próximos Passos

1. **Teste as funcionalidades**:
   - Criar conta
   - Login
   - Adicionar certificados
   - Enviar mensagem ao chat IA

2. **Customize**:
   - Edite cores em `src/screens/*/` e `src/components/`
   - Adicione seus próprios cursos
   - Configure Tranship como provider

3. **Deploy**:
   - Backend: Vercel, Railway ou Heroku
   - Frontend: Expo, AWS Amplify ou seu app store

## 8. Comandos Úteis

\`\`\`bash
# Backend
npm run dev          # Desenvolvimento
npm run build        # Build para produção
npm run prisma:studio # Visualizar dados

# Frontend
npm start            # Iniciar Expo
npm run web          # Web preview
eas build --platform all  # Build para lojas
