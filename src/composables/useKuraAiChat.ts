import { computed, ref } from 'vue'
import { usePreferredReducedMotion } from '@vueuse/core'

export interface ChatMessage {
  id: string
  role: 'assistant' | 'user'
  text: string
  sourceLabel?: string
  sourceHref?: string
}

interface PresetAnswer {
  keywords: string[]
  answer: string
  sourceLabel: string
  sourceHref: string
}

export const kuraAiPromptSuggestions = [
  'Como a Kurae aplica IA na prática?',
  'O que é a Rede Vitalis?',
  'Quais serviços vocês oferecem?',
  'Como funciona o diagnóstico inicial?',
]

const knowledgeBase: PresetAnswer[] = [
  {
    keywords: ['ia', 'pratica', 'kura', 'agente', 'agentes', 'rag', 'automacao'],
    answer:
      'Desenvolvemos agentes conectados à base documental e aos sistemas internos do cliente, com citações rastreáveis, controle de acesso e transferência para atendimento humano quando necessário — sem promessas fora da operação real.',
    sourceLabel: 'Nossos Serviços',
    sourceHref: '/servicos',
  },
  {
    keywords: ['vitalis', 'saude', 'clinica', 'clinicas', 'veterinaria', 'belem'],
    answer:
      'A Rede Vitalis é um sistema de fila inteligente, triagem assistida e prontuário digital validado em piloto real nas clínicas veterinárias municipais de Belém (PA), licenciável para prefeituras e operações de saúde.',
    sourceLabel: 'Conheça a Rede Vitalis',
    sourceHref: '/#vitalis',
  },
  {
    keywords: ['servico', 'servicos', 'modelo', 'modelos', 'contratacao', 'preco', 'valor'],
    answer:
      'Atuamos em três frentes principais: Discovery & Arquitetura de IA, Produtos Digitais & Integrações e Agentes Inteligentes. Os valores exatos dependem do escopo levantado no diagnóstico inicial com a equipe.',
    sourceLabel: 'Nossos Serviços',
    sourceHref: '/servicos',
  },
  {
    keywords: ['guarani', 'carbono', 'ambiental', 'esg', 'credito'],
    answer:
      'O Guarani é uma arquitetura conceitual voltada ao mercado voluntário de crédito de carbono, combinando rastreabilidade de ativos ambientais, auditoria documental e painéis de transparência.',
    sourceLabel: 'Portfólio Kurae',
    sourceHref: '/#projetos',
  },
  {
    keywords: ['projectgov', 'gov', 'governo', 'prefeitura', 'prefeituras', 'publico', 'auditoria'],
    answer:
      'O ProjectGov é uma plataforma voltada à gestão de projetos no setor público, estruturada com trilhas de auditoria imutáveis, controle de entregas e visibilidade para fiscalização.',
    sourceLabel: 'Portfólio Kurae',
    sourceHref: '/#projetos',
  },
  {
    keywords: ['lgpd', 'privacidade', 'dados', 'seguranca', 'cookies'],
    answer:
      'Aplicamos LGPD by design desde a arquitetura: minimização de dados em formulários, controle granular de acesso, trilha de auditoria e carregamento de métricas estritamente condicionado ao consentimento.',
    sourceLabel: 'Política de Privacidade',
    sourceHref: '/privacidade',
  },
  {
    keywords: ['diagnostico', 'contato', 'comecar', 'reuniao', 'equipe'],
    answer:
      'No diagnóstico inicial ouvimos a rotina da sua equipe, identificamos onde há retrabalho ou gargalo e desenhamos o escopo técnico antes de propor o desenvolvimento. Você pode enviar sua solicitação em Fale conosco.',
    sourceLabel: 'Fale conosco',
    sourceHref: '/contato',
  },
]

function createWelcomeMessage(): ChatMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    text: 'Olá, eu sou a Kura AI. Escolha uma pergunta abaixo ou digite sua dúvida para explorar como estruturamos produtos digitais e IA aplicada.',
    sourceLabel: 'Sobre a Kurae',
    sourceHref: '/sobre',
  }
}

function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

function findResponse(query: string): Omit<PresetAnswer, 'keywords'> {
  const normalized = normalizeForMatch(query)
  const tokens = normalized.split(/[^a-z0-9]+/).filter(Boolean)

  const match = knowledgeBase.find((entry) =>
    entry.keywords.some((kw) => tokens.includes(kw)),
  )

  return (
    match ?? {
      answer:
        'Posso detalhar nossos serviços de software, automação com IA e cases como a Rede Vitalis, Guarani e ProjectGov. Para estimativas ou escopo específico, nossa equipe técnica avalia o cenário diretamente com você.',
      sourceLabel: 'Fale conosco',
      sourceHref: '/contato',
    }
  )
}

const messages = ref<ChatMessage[]>([createWelcomeMessage()])
const userInput = ref('')
const isStreaming = ref(false)
const isWidgetOpen = ref(false)
let streamTimer: ReturnType<typeof setInterval> | null = null

export function useKuraAiChat() {
  const reducedMotion = usePreferredReducedMotion()
  const canSend = computed(() => userInput.value.trim().length > 0 && !isStreaming.value)

  function stopStreamTimer() {
    if (streamTimer !== null) {
      clearInterval(streamTimer)
      streamTimer = null
    }
    isStreaming.value = false
  }

  function resetConversation() {
    stopStreamTimer()
    userInput.value = ''
    messages.value = [createWelcomeMessage()]
  }

  function openWidget() {
    isWidgetOpen.value = true
  }

  function closeWidget() {
    isWidgetOpen.value = false
  }

  function toggleWidget() {
    isWidgetOpen.value = !isWidgetOpen.value
  }

  function submitQuestion(rawQuestion?: string) {
    const question = (rawQuestion ?? userInput.value).trim()
    if (!question || isStreaming.value) return

    userInput.value = ''
    const now = Date.now()
    messages.value.push({
      id: `user-${now}`,
      role: 'user',
      text: question,
    })

    const matched = findResponse(question)
    const assistantMessage: ChatMessage = {
      id: `assistant-${now + 1}`,
      role: 'assistant',
      text: '',
      sourceLabel: matched.sourceLabel,
      sourceHref: matched.sourceHref,
    }
    messages.value.push(assistantMessage)

    if (reducedMotion.value === 'reduce') {
      assistantMessage.text = matched.answer
      return
    }

    isStreaming.value = true
    const words = matched.answer.split(' ')
    let cursor = 0

    if (streamTimer !== null) clearInterval(streamTimer)
    streamTimer = setInterval(() => {
      const target = messages.value[messages.value.length - 1]
      if (!target || cursor >= words.length) {
        stopStreamTimer()
        return
      }

      target.text = cursor === 0 ? words[cursor]! : `${target.text} ${words[cursor]}`
      cursor += 1
    }, 30)
  }

  return {
    promptSuggestions: kuraAiPromptSuggestions,
    messages,
    userInput,
    isStreaming,
    canSend,
    isWidgetOpen,
    openWidget,
    closeWidget,
    toggleWidget,
    submitQuestion,
    stopStreamTimer,
    resetConversation,
  }
}
