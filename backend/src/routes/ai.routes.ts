import { Router } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { prisma } from '../config/prisma';
import OpenAI from 'openai';

const router = Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const PORTO_CONTEXT = `Você é um assistente especializado em questões do setor portuário e segurança do trabalho.
Responda perguntas sobre:
- Normas Regulamentadoras (NRs) relacionadas ao trabalho portuário
- Segurança em ambientes portuários
- Operação de equipamentos portuários
- Procedimentos e protocolos de trabalho
- Certificações e capacitações profissionais
- Dicas de empregabilidade para trabalhadores portuários
- Cursos e treinamentos recomendados

Sempre responda em português, de forma clara e profissional.`;

// POST /api/ai/chat
router.post('/chat', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Save user message
    const userChat = await prisma.aIChatMessage.create({
      data: {
        userId: req.userId!,
        message,
      },
    });

    // Get user profile for context
    const user = await prisma.user.findUnique({
      where: { id: req.userId! },
      include: {
        certificates: {
          select: { certificateName: true, certificateType: true, status: true },
          take: 5,
        },
      },
    });

    const userContext = user
      ? `Usuário: ${user.fullName}, Localização: ${user.city}, ${user.state}. Certificados: ${user.certificates
          .map((c) => `${c.certificateName} (${c.status})`)
          .join(', ')}`
      : '';

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `${PORTO_CONTEXT}\n\nContexto do usuário:\n${userContext}`,
        },
        {
          role: 'user',
          content: message,
        },
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const aiResponse = completion.choices[0]?.message?.content || 'Desculpe, não consegui gerar uma resposta.';

    // Save AI response
    await prisma.aIChatMessage.update({
      where: { id: userChat.id },
      data: { response: aiResponse },
    });

    res.json({
      id: userChat.id,
      message,
      response: aiResponse,
    });
  } catch (error) {
    console.error('AI chat error:', error);
    res.status(500).json({ error: 'Failed to process AI chat' });
  }
});

// GET /api/ai/chat/history
router.get('/chat/history', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const messages = await prisma.aIChatMessage.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: 'asc' },
      take: 50,
    });

    res.json(messages);
  } catch (error) {
    console.error('Error fetching chat history:', error);
    res.status(500).json({ error: 'Failed to fetch chat history' });
  }
});

// POST /api/ai/generate-resume
router.post('/generate-resume', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { fullName, skills, experience, education, summary } = req.body;

    if (!fullName || !skills) {
      return res.status(400).json({ error: 'Name and skills are required' });
    }

    const prompt = `Gere um currículo profissional em formato texto para o setor portuário com as seguintes informações:
    
Nome: ${fullName}
Resumo: ${summary || 'Profissional experiente do setor portuário'}
Habilidades: ${Array.isArray(skills) ? skills.join(', ') : skills}
Experiência: ${experience || 'Não informada'}
Educação: ${education || 'Não informada'}

Forneça um currículo bem estruturado, profissional e pronto para candidaturas.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content:
            'Você é um especialista em criação de currículos para profissionais do setor portuário. Crie currículos bem estruturados, profissionais e destacando as habilidades relevantes.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 1000,
    });

    const resumeContent = completion.choices[0]?.message?.content || '';

    // Save resume request
    const resumeRequest = await prisma.resumeRequest.create({
      data: {
        userId: req.userId!,
        fullName,
        email: '',
        phone: '',
        city: '',
        state: '',
        skills: Array.isArray(skills) ? skills : [skills],
        experience,
        education,
        generatedResume: resumeContent,
        generatedAt: new Date(),
      },
    });

    res.json({
      resumeContent,
      id: resumeRequest.id,
    });
  } catch (error) {
    console.error('Resume generation error:', error);
    res.status(500).json({ error: 'Failed to generate resume' });
  }
});

export default router;
