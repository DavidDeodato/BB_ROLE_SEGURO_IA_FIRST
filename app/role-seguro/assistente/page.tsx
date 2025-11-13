"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Bot, Send, Sparkles, Shield } from "lucide-react"

interface Message {
  role: "user" | "assistant"
  content: string
}

const initialMessages: Message[] = [
  {
    role: "assistant",
    content:
      "Oi! Eu sou o Assistente Rolê Seguro. Posso te ajudar a entender como usar o seguro, como juntar provas, como abrir sinistro e se sua situação está coberta. O que rolou?",
  },
]

const mockResponses: Record<string, string> = {
  default:
    "Entendi sua situação. Vou te ajudar! Para ter certeza de que estou dando a melhor orientação, você pode me contar mais detalhes sobre o que aconteceu?",
  roubo:
    "Sinto muito pelo que aconteceu. Vamos resolver isso juntos. Primeiro, me confirma: você estava dentro do evento quando o celular foi roubado? E você fez check-in no início do evento?",
  coberto:
    "Para avaliar se sua situação está coberta, preciso saber: 1) O incidente aconteceu durante o horário do evento + 60 min? 2) Você estava dentro do perímetro do evento? 3) Foi roubo ou furto (não perda acidental)? Me conta como foi!",
  sinistro:
    "Para abrir um sinistro, você vai precisar reunir algumas evidências: print do bloqueio do aparelho, protocolo da operadora, BO digital, e um relato detalhado. Você já tem alguma dessas coisas?",
  bloqueio:
    'Ótimo! Vamos bloquear tudo agora mesmo. Passo 1: Entre no "Buscar Meu Dispositivo" (Android) ou "Buscar" (iOS) de outro celular ou computador. Já conseguiu acessar?',
  provas:
    "As evidências obrigatórias são: 1) Print do bloqueio do aparelho, 2) Protocolo do Celular Seguro da operadora, 3) Boletim de Ocorrência, 4) Relato detalhado. Quanto mais completo, melhor! Você já tem alguma dessas?",
  bo: "O Boletim de Ocorrência pode ser feito online pela Delegacia Eletrônica do seu estado. É super rápido! Você vai precisar informar: local, horário, como aconteceu, e modelo do celular. Quer que eu te passe o link da Delegacia Eletrônica?",
  "quanto tempo":
    "O prazo para análise é de até 48 horas úteis após você enviar TODA a documentação completa. Se faltar algum documento, a gente entra em contato pedindo. Por isso é importante enviar tudo de uma vez!",
  valor:
    "O valor da indenização depende do modelo do celular e da avaliação. A cobertura é de até R$ 5.000 para o aparelho e até R$ 3.000 para transações sob coação. A análise considera valor de mercado e depreciação.",
  negado:
    "Se o sinistro for negado, você recebe uma explicação detalhada do motivo. Principais causas de negação: falta de evidências, incidente fora do período/local de cobertura, ou inconsistências no relato. Você pode contestar apresentando mais provas.",
}

export default function AssistentePage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase()

    if (lowerInput.includes("roub") || lowerInput.includes("roub")) {
      return mockResponses["roubo"]
    }
    if (lowerInput.includes("coberto") || lowerInput.includes("cobre")) {
      return mockResponses["coberto"]
    }
    if (lowerInput.includes("sinistro") || lowerInput.includes("abrir")) {
      return mockResponses["sinistro"]
    }
    if (lowerInput.includes("bloque") || lowerInput.includes("como bloque")) {
      return mockResponses["bloqueio"]
    }
    if (lowerInput.includes("prova") || lowerInput.includes("evidencia") || lowerInput.includes("documento")) {
      return mockResponses["provas"]
    }
    if (lowerInput.includes("bo") || lowerInput.includes("boletim") || lowerInput.includes("ocorrencia")) {
      return mockResponses["bo"]
    }
    if (lowerInput.includes("quanto tempo") || lowerInput.includes("prazo") || lowerInput.includes("demora")) {
      return mockResponses["quanto tempo"]
    }
    if (lowerInput.includes("valor") || lowerInput.includes("quanto") || lowerInput.includes("indeniza")) {
      return mockResponses["valor"]
    }
    if (lowerInput.includes("negado") || lowerInput.includes("recusado") || lowerInput.includes("negou")) {
      return mockResponses["negado"]
    }

    return mockResponses["default"]
  }

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = { role: "user", content: input }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    setTimeout(
      () => {
        const response = getResponse(input)
        const assistantMessage: Message = { role: "assistant", content: response }
        setMessages((prev) => [...prev, assistantMessage])
        setIsTyping(false)
      },
      1000 + Math.random() * 1000,
    )
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const quickQuestions = [
    "Meu celular foi roubado, o que faço?",
    "Como sei se está coberto?",
    "Que provas preciso juntar?",
    "Como fazer o BO online?",
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-muted/30">
        <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-12 border-b">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Bot className="h-6 w-6 text-primary" />
              </div>
              <div>
                <Badge className="mb-1">Inteligência Artificial</Badge>
                <h1 className="text-2xl md:text-3xl font-bold">Assistente Rolê Seguro</h1>
              </div>
            </div>
            <p className="text-center text-muted-foreground">Tire suas dúvidas e receba orientação em tempo real</p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Card className="flex flex-col h-[600px]">
              <CardContent className="flex-1 p-6 overflow-y-auto space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {message.role === "assistant" && (
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Bot className="h-5 w-5 text-primary" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                      }`}
                    >
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                    </div>
                    {message.role === "user" && (
                      <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                        <Shield className="h-5 w-5 text-accent" />
                      </div>
                    )}
                  </div>
                ))}
                {isTyping && (
                  <div className="flex gap-3 justify-start">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Bot className="h-5 w-5 text-primary" />
                    </div>
                    <div className="bg-muted rounded-2xl px-4 py-3">
                      <div className="flex gap-1">
                        <div
                          className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce"
                          style={{ animationDelay: "0ms" }}
                        />
                        <div
                          className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce"
                          style={{ animationDelay: "150ms" }}
                        />
                        <div
                          className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce"
                          style={{ animationDelay: "300ms" }}
                        />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </CardContent>

              {messages.length === 1 && (
                <div className="px-6 pb-4">
                  <p className="text-xs text-muted-foreground mb-3">Perguntas frequentes:</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {quickQuestions.map((question, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="justify-start text-left h-auto py-2 px-3 whitespace-normal bg-transparent"
                        onClick={() => {
                          setInput(question)
                          setTimeout(() => handleSend(), 100)
                        }}
                      >
                        <Sparkles className="h-3 w-3 mr-2 shrink-0" />
                        <span className="text-xs">{question}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-t p-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Digite sua mensagem..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-1"
                  />
                  <Button onClick={handleSend} disabled={!input.trim() || isTyping}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>

            <p className="text-center text-xs text-muted-foreground mt-4">
              Este é um assistente simulado para demonstração. Em produção, seria integrado com IA real.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
