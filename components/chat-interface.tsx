"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { PlusCircle, Send, MessageSquare, Sparkles, Menu } from "lucide-react"
import { cn } from "@/lib/utils"

type Message = {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

type Conversation = {
  id: string
  title: string
  messages: Message[]
  createdAt: Date
}

export function ChatInterface() {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: "1",
      title: "Como calcular o DAS?",
      messages: [],
      createdAt: new Date(Date.now() - 86400000),
    },
    {
      id: "2",
      title: "Dúvidas sobre nota fiscal",
      messages: [],
      createdAt: new Date(Date.now() - 172800000),
    },
  ])
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null)
  const [inputMessage, setInputMessage] = useState("")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const currentConversation = conversations.find((c) => c.id === currentConversationId)

  const handleNewConversation = () => {
    const newConversation: Conversation = {
      id: Date.now().toString(),
      title: "Nova conversa",
      messages: [],
      createdAt: new Date(),
    }
    setConversations([newConversation, ...conversations])
    setCurrentConversationId(newConversation.id)
  }

  const handleSendMessage = () => {
    if (!inputMessage.trim() || !currentConversationId) return

    const newMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputMessage,
      timestamp: new Date(),
    }

    setConversations(
      conversations.map((conv) => {
        if (conv.id === currentConversationId) {
          const updatedMessages = [...conv.messages, newMessage]

          // Simular resposta do assistente
          setTimeout(() => {
            const assistantMessage: Message = {
              id: (Date.now() + 1).toString(),
              role: "assistant",
              content:
                "Esta é uma resposta simulada. Aqui você integrará seu bot real para processar as mensagens e retornar respostas personalizadas sobre MEI.",
              timestamp: new Date(),
            }

            setConversations((prev) =>
              prev.map((c) =>
                c.id === currentConversationId ? { ...c, messages: [...c.messages, assistantMessage] } : c,
              ),
            )
          }, 1000)

          return {
            ...conv,
            messages: updatedMessages,
            title: conv.messages.length === 0 ? inputMessage.slice(0, 30) + "..." : conv.title,
          }
        }
        return conv
      }),
    )

    setInputMessage("")
  }

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <aside
        className={cn(
          "border-r border-border bg-muted/30 transition-all duration-300",
          sidebarOpen ? "w-64" : "w-0 overflow-hidden",
        )}
      >
        <div className="p-4 space-y-4 h-full flex flex-col">
          <Button onClick={handleNewConversation} className="w-full justify-start gap-2">
            <PlusCircle className="w-4 h-4" />
            Nova Conversa
          </Button>

          <div className="flex-1 overflow-hidden">
            <h3 className="text-sm font-medium text-muted-foreground mb-2 px-2">Histórico</h3>
            <ScrollArea className="h-full">
              <div className="space-y-1">
                {conversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => setCurrentConversationId(conv.id)}
                    className={cn(
                      "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                      "hover:bg-accent/50",
                      currentConversationId === conv.id ? "bg-accent text-accent-foreground" : "text-muted-foreground",
                    )}
                  >
                    <div className="flex items-start gap-2">
                      <MessageSquare className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span className="truncate">{conv.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border p-4 flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-sm">MEI Assistant</h2>
              <p className="text-xs text-muted-foreground">Assistente para Microempreendedores</p>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-4">
          {!currentConversation ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center space-y-4 max-w-md">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Bem-vindo ao MEI Assistant</h3>
                <p className="text-muted-foreground text-pretty">
                  Inicie uma nova conversa para começar a tirar suas dúvidas sobre gestão do MEI, cálculo de impostos e
                  muito mais.
                </p>
                <Button onClick={handleNewConversation} className="mt-4">
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Iniciar Nova Conversa
                </Button>
              </div>
            </div>
          ) : currentConversation.messages.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center space-y-4 max-w-md">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
                  <MessageSquare className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Como posso ajudar?</h3>
                <p className="text-muted-foreground text-pretty">
                  Faça perguntas sobre impostos, obrigações fiscais, gestão financeira ou qualquer dúvida relacionada ao
                  seu MEI.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-6 max-w-3xl mx-auto">
              {currentConversation.messages.map((message) => (
                <div
                  key={message.id}
                  className={cn("flex gap-3", message.role === "user" ? "justify-end" : "justify-start")}
                >
                  {message.role === "assistant" && (
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-4 h-4 text-primary" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "rounded-2xl px-4 py-3 max-w-[80%]",
                      message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted",
                    )}
                  >
                    <p className="text-sm leading-relaxed">{message.content}</p>
                  </div>
                  {message.role === "user" && (
                    <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-medium">Você</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        {/* Input Area */}
        <div className="border-t border-border p-4">
          <div className="max-w-3xl mx-auto">
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Digite sua mensagem..."
                className="flex-1"
                disabled={!currentConversationId}
              />
              <Button onClick={handleSendMessage} disabled={!inputMessage.trim() || !currentConversationId} size="icon">
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              O assistente pode cometer erros. Verifique informações importantes.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
