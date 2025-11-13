import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText } from "lucide-react"

export default function PoliticaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-muted/50 to-background py-16">
          <div className="container mx-auto px-4 text-center">
            <Badge className="mb-4">Informações Legais</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Política de Privacidade</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Última atualização: Janeiro de 2025</p>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <Card className="mb-8">
              <CardContent className="p-8 prose prose-sm max-w-none">
                <div className="flex items-center gap-3 mb-6">
                  <FileText className="h-8 w-8 text-primary" />
                  <h2 className="text-2xl font-bold m-0">Termos de Uso e Privacidade</h2>
                </div>

                <h3 className="text-xl font-semibold mt-8 mb-4">1. Coleta de Dados</h3>
                <p className="text-muted-foreground leading-relaxed">
                  O BB Rolê Seguro coleta apenas os dados necessários para a contratação e execução do seguro: nome
                  completo, CPF, e-mail, telefone e dados do evento. Dados de localização são coletados apenas durante o
                  check-in e o período de cobertura para validação da apólice.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4">2. Uso dos Dados</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Seus dados são utilizados exclusivamente para: (a) emissão da apólice de seguro; (b) validação de
                  check-in e ativação da cobertura; (c) análise de sinistros; (d) comunicação sobre o status da
                  cobertura e sinistros; (e) cumprimento de obrigações legais e regulatórias da SUSEP.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4">3. Compartilhamento</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Os dados podem ser compartilhados com: seguradoras parceiras responsáveis pela emissão das apólices,
                  plataformas de eventos para validação de ingressos, autoridades quando exigido por lei, e prestadores
                  de serviços técnicos sob contrato de confidencialidade. Nunca vendemos seus dados a terceiros.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4">4. Segurança</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Utilizamos criptografia TLS para transmissão de dados, armazenamento em servidores seguros com
                  certificações ISO 27001, controles de acesso rigorosos, e monitoramento constante contra ameaças.
                  Realizamos backups regulares e testes de segurança periódicos.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4">5. Seus Direitos</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Você tem direito a: acessar seus dados pessoais, corrigir informações incorretas, solicitar a exclusão
                  de dados (exceto quando há obrigação legal de retenção), revogar consentimentos, e portar seus dados
                  para outra instituição. Para exercer seus direitos, entre em contato através do e-mail
                  privacidade@roleseguro.com.br.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4">6. Cookies</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Utilizamos cookies essenciais para o funcionamento da plataforma, cookies de analytics para entender
                  como você usa o serviço (anônimos), e cookies de preferência para salvar suas escolhas. Você pode
                  gerenciar cookies nas configurações do seu navegador.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4">7. Retenção de Dados</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Dados de apólices são mantidos por 5 anos após o término da cobertura, conforme exigência da SUSEP.
                  Dados de sinistros são mantidos por 10 anos. Dados de marketing são mantidos até você solicitar a
                  exclusão. Logs de sistema são mantidos por 1 ano.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4">8. Menores de Idade</h3>
                <p className="text-muted-foreground leading-relaxed">
                  O serviço é destinado a maiores de 18 anos. Para menores entre 16 e 18 anos, é necessário
                  consentimento dos responsáveis legais. Não coletamos intencionalmente dados de menores de 16 anos.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4">9. Alterações na Política</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Esta política pode ser atualizada periodicamente. Mudanças significativas serão comunicadas por e-mail
                  com 30 dias de antecedência. A data da última atualização está sempre indicada no topo desta página.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4">10. Contato</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Para dúvidas sobre privacidade: privacidade@roleseguro.com.br
                  <br />
                  Para questões sobre o seguro: contato@roleseguro.com.br
                  <br />
                  Telefone: 0800 123 4567
                  <br />
                  Endereço: Av. Paulista, 1000 - São Paulo, SP
                </p>

                <div className="mt-12 p-6 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2">Informações Regulatórias</h4>
                  <p className="text-sm text-muted-foreground m-0">
                    O BB Rolê Seguro é um produto de seguro operado pelo Banco do Brasil S.A. em parceria com
                    seguradoras autorizadas pela SUSEP (Superintendência de Seguros Privados). O registro deste produto
                    na SUSEP não implica, por parte da autarquia, incentivo ou recomendação à sua comercialização. As
                    condições contratuais e apólice completa estão disponíveis mediante solicitação.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
