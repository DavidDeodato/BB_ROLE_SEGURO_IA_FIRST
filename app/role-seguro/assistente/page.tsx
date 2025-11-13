"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Bot, Send, Sparkles, Shield } from "lucide-react"

type Message = {
  id: string
  role: "user" | "assistant"
  content: string
}

function MarkdownContent({ content }: { content: string }) {
  const formatMarkdown = (text: string) => {
    // Bold text
    let formatted = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")

    // Lists
    formatted = formatted
      .split("\n")
      .map((line) => {
        if (line.trim().startsWith("- ")) {
          return `<li class="ml-4">${line.trim().substring(2)}</li>`
        }
        if (/^\d+\.\s/.test(line.trim())) {
          return `<li class="ml-4">${line.trim().replace(/^\d+\.\s/, "")}</li>`
        }
        return line
      })
      .join("\n")

    // Wrap consecutive list items in ul
    formatted = formatted.replace(/(<li.*<\/li>\n?)+/g, '<ul class="space-y-1 my-2">$&</ul>')

    // Paragraphs
    formatted = formatted
      .split("\n\n")
      .map((para) => {
        if (!para.includes("<ul>") && !para.includes("<li>")) {
          return `<p class="mb-2">${para}</p>`
        }
        return para
      })
      .join("")

    return formatted
  }

  return (
    <div
      className="text-sm leading-relaxed prose prose-sm prose-invert max-w-none"
      dangerouslySetInnerHTML={{ __html: formatMarkdown(content) }}
    />
  )
}

export default function AssistentePage() {
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const messagesContainerRef = useRef<HTMLDivElement>(null)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Oi! 👋 Eu sou o Assistente Rolê Seguro. Posso te ajudar a entender como usar o seguro, como juntar provas, como abrir sinistro e se sua situação está coberta. O que rolou?",
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, 100)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      })

      if (!response.ok) throw new Error("Failed to get response")

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()

      if (!reader) throw new Error("No reader available")

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "",
      }

      setMessages((prev) => [...prev, assistantMessage])

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        assistantMessage.content += chunk
        setMessages((prev) => [...prev.slice(0, -1), { ...assistantMessage }])
      }
    } catch (error) {
      console.error("Error:", error)
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Desculpa, deu um erro aqui. Tenta de novo?",
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const sendQuickQuestion = (question: string) => {
    setInput(question)
    setTimeout(() => {
      const form = document.querySelector("form")
      if (form) {
        const submitEvent = new Event("submit", { bubbles: true, cancelable: true })
        form.dispatchEvent(submitEvent)
      }
    }, 100)
  }

  const quickQuestions = [
    "Meu celular foi roubado, o que faço?",
    "Como sei se está coberto?",
    "Que provas preciso juntar?",
    "Como fazer o BO online?",
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 bg-muted/30">
        <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-8 sm:py-10 lg:py-12 border-b">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <Bot className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              </div>
              <div>
                <Badge className="mb-1 text-xs">Inteligência Artificial</Badge>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Assistente Rolê Seguro</h1>
              </div>
            </div>
            <p className="text-center text-sm sm:text-base text-muted-foreground px-4">
              Tire suas dúvidas e receba orientação em tempo real
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-4 sm:py-6 lg:py-8">
          <div className="max-w-4xl mx-auto">
            <Card className="flex flex-col h-[calc(100vh-280px)] sm:h-[600px]">
              <CardContent
                ref={messagesContainerRef}
                className="flex-1 p-3 sm:p-4 lg:p-6 overflow-y-auto space-y-3 sm:space-y-4"
              >
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-2 sm:gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {message.role === "assistant" && (
                      <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Bot className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] sm:max-w-[80%] rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3 ${
                        message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                      }`}
                    >
                      {message.role === "assistant" ? (
                        <MarkdownContent content={message.content} />
                      ) : (
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                      )}
                    </div>
                    {message.role === "user" && (
                      <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                        <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
                      </div>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-2 sm:gap-3 justify-start">
                    <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Bot className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                    </div>
                    <div className="bg-muted rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3">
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
                <div className="px-3 sm:px-4 lg:px-6 pb-3 sm:pb-4">
                  <p className="text-xs text-muted-foreground mb-2 sm:mb-3">Perguntas frequentes:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {quickQuestions.map((question, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="justify-start text-left h-auto py-2.5 sm:py-2 px-3 whitespace-normal bg-transparent"
                        onClick={() => sendQuickQuestion(question)}
                      >
                        <Sparkles className="h-3 w-3 mr-2 shrink-0" />
                        <span className="text-xs">{question}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-t p-3 sm:p-4">
                <form onSubmit={handleSubmit} className="flex gap-2">
                  <Input
                    placeholder="Digite sua mensagem..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="flex-1 h-11 sm:h-10 text-base"
                    disabled={isLoading}
                  />
                  <Button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    className="h-11 w-11 sm:h-10 sm:w-10 shrink-0"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </Card>

            <p className="text-center text-xs text-muted-foreground mt-3 sm:mt-4 px-4">
              Assistente com IA real usando GPT-4o-mini. Respostas em tempo real com streaming.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
