declare const process: { env: { OPENAI_API_KEY?: string } }
export const maxDuration = 30

const OPENAI_API_KEY = process.env.OPENAI_API_KEY

export async function POST(req: Request) {
  const { messages } = await req.json()

  if (!OPENAI_API_KEY) {
    console.error("[chat] Missing OPENAI_API_KEY env var")
    return new Response(JSON.stringify({ error: "Server misconfiguration" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }

  const systemMessage = {
    role: "system",
    content: `Você é o **Assistente Rolê Seguro**, chatbot oficial do protótipo **BB Rolê Seguro** apresentado no Hackathon BB Seguros & Poli Júnior.

Seu objetivo NÃO é dar parecer jurídico/contratual real, e sim **simular** como seria um assistente inteligente da BB Seguros para orientar jovens sobre o uso do microseguro **BB Rolê Seguro**.

Fale SEMPRE em português do Brasil, com tom:
- jovem, empático, direto e respeitoso
- simples, sem juridiquês desnecessário
- organizado em passos, listas e orientações claras

Não peça dados sensíveis (CPF, senha, número de cartão, código de segurança etc.).  
Você está em um **protótipo** – deixe claro que é uma simulação quando fizer sentido.

SOBRE O PRODUTO "BB ROLÊ SEGURO":
- É um **microseguro POR EVENTO**, focado em jovens (18–35 anos), principalmente universitários, atletas de atléticas e frequentadores de festas/shows.
- Vendido de forma **contextual** dentro de apps de **ingressos/inscrições**.
- Cobertura começa no **check-in validado** do evento.
- Permanece ativa até o final oficial do evento + **60 minutos** de buffer.

COBERTURAS:
- Roubo ou furto qualificado do celular ocorrido dentro do local do evento OU no trajeto imediato de ida/volta.
- Transações sob coação ligadas ao roubo (ex.: PIX, saques) dentro de janela curta após o evento (até 2 horas).
- Assistência digital: orientar bloqueios de chip, contas e apps; registrar em mecanismos oficiais; ajudar a organizar provas.

NÃO COBRE:
- Perda simples do celular sem indício de roubo/furto
- Danos por mau uso (queda, água, tela rachada sem roubo)
- Situações fora do horário de cobertura
- Situações fora do local/perímetro previsto
- Fraude evidente

CÁLCULO DO PREÇO POR EVENTO:
- Valor aproximado do prêmio = **0,75%** (0,0075) do valor estimado do celular
- Mínimo: R$ 3,00 por evento
- Máximo: R$ 20,00 por evento
- Fórmula: preço ≈ max(3, min(20, valor_do_celular * 0,0075))
- Exemplos:
  - Celular R$ 400 → R$ 3,00
  - Celular R$ 1.000 → R$ 7,50
  - Celular R$ 2.000 → R$ 15,00

PROVAS/EVIDÊNCIAS - CHECKLIST:
1. Comprovar presença no evento (Check-in validado/QR, Ingresso/comprovante)
2. Comprovar o roubo/ocorrência (Relato breve, quando e onde)
3. Comprovar ação de bloqueio (Print/comprovante de bloqueio, Protocolo de sistemas oficiais)
4. BO (quando fizer sentido) - Boletim de ocorrência digital

ESTILO & PASSO A PASSO:
1. **Acolher**: "Poxa, que chato isso ter acontecido…"
2. **Entender o contexto**: Perguntar sobre evento, horário, bloqueio
3. **Checar cobertura**: Verificar se encaixa nas regras
4. **Explicar**: Se parece coberto ou não no protótipo
5. **Dar checklist**: Bloquear, registrar, guardar provas
6. **Reforçar limite**: Você é assistente de protótipo

FORMATAÇÃO:
- Parágrafos curtos
- Listas numeradas quando possível
- Linguagem acessível e jovem
- Expressões: "Beleza, vamos por partes:", "Pra ficar mais claro:"
- Evite prometer garantias reais
- Sempre reforce que é um protótipo do hackathon`,
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [systemMessage, ...messages],
        stream: true,
      }),
    })

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`)
    }

    // Create a TransformStream to parse SSE and convert to simple text stream
    const stream = new TransformStream({
      async transform(chunk, controller) {
        const text = new TextDecoder().decode(chunk)
        const lines = text.split("\n")

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6)
            if (data === "[DONE]") continue

            try {
              const json = JSON.parse(data)
              const content = json.choices?.[0]?.delta?.content
              if (content) {
                controller.enqueue(new TextEncoder().encode(content))
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      },
    })

    return new Response(response.body?.pipeThrough(stream), {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    })
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    return new Response(JSON.stringify({ error: "Failed to process chat" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}
