"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, Upload, FileText } from "lucide-react"
import { useRouter } from "next/navigation"

export default function SinistroPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    eventName: "",
    incidentDate: "",
    incidentTime: "",
    description: "",
    phoneModel: "",
    imei: "",
    boNumber: "",
    carrierProtocol: "",
  })
  const [files, setFiles] = useState<{
    blockageProof?: File
    boDocument?: File
    carrierProtocol?: File
    photos?: File[]
  }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const selectedFiles = e.target.files
    if (selectedFiles && selectedFiles.length > 0) {
      if (field === "photos") {
        setFiles({ ...files, [field]: Array.from(selectedFiles) })
      } else {
        setFiles({ ...files, [field]: selectedFiles[0] })
      }
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false)
      router.push("/role-seguro/sinistro/success")
    }, 2000)
  }

  const isFormValid =
    formData.eventName &&
    formData.incidentDate &&
    formData.incidentTime &&
    formData.description &&
    formData.phoneModel &&
    formData.boNumber &&
    formData.carrierProtocol &&
    files.blockageProof &&
    files.boDocument

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-destructive/10 to-muted py-10 sm:py-12 lg:py-16">
          <div className="container mx-auto px-4 text-center">
            <Badge variant="destructive" className="mb-3 sm:mb-4">
              Abertura de Sinistro
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">Abrir sinistro</h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
              Preencha os dados e envie as evidências para análise
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4 py-8 sm:py-12 lg:py-16">
          <div className="max-w-4xl mx-auto">
            <Card className="mb-6 sm:mb-8 border-l-4 border-l-destructive">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start gap-3 sm:gap-4">
                  <AlertCircle className="h-5 w-5 sm:h-6 sm:w-6 text-destructive shrink-0 mt-0.5 sm:mt-1" />
                  <div>
                    <h3 className="font-bold text-base sm:text-lg mb-2">Antes de começar</h3>
                    <ul className="text-sm text-muted-foreground space-y-1 leading-relaxed">
                      <li>• Você tem até 48 horas após o incidente para enviar o sinistro</li>
                      <li>• Todas as evidências obrigatórias devem ser anexadas</li>
                      <li>• Certifique-se de que já fez o bloqueio do aparelho e o BO</li>
                      <li>• A análise leva até 48 horas úteis após o envio completo</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <Card>
                <CardHeader className="px-4 sm:px-6 pt-4 sm:pt-6">
                  <CardTitle className="text-lg sm:text-xl">Informações do evento</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 px-4 sm:px-6 pb-4 sm:pb-6">
                  <div>
                    <Label htmlFor="eventName" className="text-sm sm:text-base">
                      Nome do evento *
                    </Label>
                    <Input
                      id="eventName"
                      name="eventName"
                      placeholder="Ex: Rock in Rio 2024"
                      value={formData.eventName}
                      onChange={handleInputChange}
                      required
                      className="h-11 sm:h-10 text-base mt-1.5"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="incidentDate" className="text-sm sm:text-base">
                        Data do incidente *
                      </Label>
                      <Input
                        id="incidentDate"
                        name="incidentDate"
                        type="date"
                        value={formData.incidentDate}
                        onChange={handleInputChange}
                        required
                        className="h-11 sm:h-10 text-base mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="incidentTime" className="text-sm sm:text-base">
                        Horário aproximado *
                      </Label>
                      <Input
                        id="incidentTime"
                        name="incidentTime"
                        type="time"
                        value={formData.incidentTime}
                        onChange={handleInputChange}
                        required
                        className="h-11 sm:h-10 text-base mt-1.5"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="px-4 sm:px-6 pt-4 sm:pt-6">
                  <CardTitle className="text-lg sm:text-xl">Descrição do ocorrido</CardTitle>
                </CardHeader>
                <CardContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                  <Label htmlFor="description" className="text-sm sm:text-base">
                    Relate com detalhes o que aconteceu *
                  </Label>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="Descreva: onde você estava, como foi o roubo/furto, se houve ameaça, se havia testemunhas, características do autor (se viu), etc. Quanto mais detalhes, melhor."
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={6}
                    required
                    className="mt-2 text-base"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    Mínimo 100 caracteres. Seja o mais específico possível.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="px-4 sm:px-6 pt-4 sm:pt-6">
                  <CardTitle className="text-lg sm:text-xl">Informações do aparelho</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 px-4 sm:px-6 pb-4 sm:pb-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phoneModel" className="text-sm sm:text-base">
                        Modelo do celular *
                      </Label>
                      <Input
                        id="phoneModel"
                        name="phoneModel"
                        placeholder="Ex: iPhone 15 Pro Max"
                        value={formData.phoneModel}
                        onChange={handleInputChange}
                        required
                        className="h-11 sm:h-10 text-base mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="imei" className="text-sm sm:text-base">
                        IMEI (se souber)
                      </Label>
                      <Input
                        id="imei"
                        name="imei"
                        placeholder="15 dígitos"
                        value={formData.imei}
                        onChange={handleInputChange}
                        className="h-11 sm:h-10 text-base mt-1.5"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="px-4 sm:px-6 pt-4 sm:pt-6">
                  <CardTitle className="text-lg sm:text-xl">Protocolos obrigatórios</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 px-4 sm:px-6 pb-4 sm:pb-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="boNumber" className="text-sm sm:text-base">
                        Número do Boletim de Ocorrência *
                      </Label>
                      <Input
                        id="boNumber"
                        name="boNumber"
                        placeholder="Ex: 2024.00123456"
                        value={formData.boNumber}
                        onChange={handleInputChange}
                        required
                        className="h-11 sm:h-10 text-base mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="carrierProtocol" className="text-sm sm:text-base">
                        Protocolo da operadora (Celular Seguro) *
                      </Label>
                      <Input
                        id="carrierProtocol"
                        name="carrierProtocol"
                        placeholder="Ex: 987654321"
                        value={formData.carrierProtocol}
                        onChange={handleInputChange}
                        required
                        className="h-11 sm:h-10 text-base mt-1.5"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="px-4 sm:px-6 pt-4 sm:pt-6">
                  <CardTitle className="text-lg sm:text-xl">Evidências (arquivos)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 px-4 sm:px-6 pb-4 sm:pb-6">
                  <div>
                    <Label htmlFor="blockageProof" className="text-sm sm:text-base">
                      Print do bloqueio do aparelho *
                    </Label>
                    <div className="mt-2">
                      <label className="flex items-center gap-2 sm:gap-3 p-4 sm:p-4 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors active:bg-muted">
                        <Upload className="h-5 w-5 text-muted-foreground shrink-0" />
                        <span className="text-sm flex-1 truncate">
                          {files.blockageProof ? files.blockageProof.name : "Clique para fazer upload"}
                        </span>
                        <input
                          id="blockageProof"
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileChange(e, "blockageProof")}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="boDocument" className="text-sm sm:text-base">
                      Documento do BO (PDF ou imagem) *
                    </Label>
                    <div className="mt-2">
                      <label className="flex items-center gap-2 sm:gap-3 p-4 sm:p-4 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors active:bg-muted">
                        <Upload className="h-5 w-5 text-muted-foreground shrink-0" />
                        <span className="text-sm flex-1 truncate">
                          {files.boDocument ? files.boDocument.name : "Clique para fazer upload"}
                        </span>
                        <input
                          id="boDocument"
                          type="file"
                          accept="image/*,.pdf"
                          onChange={(e) => handleFileChange(e, "boDocument")}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="carrierProtocolFile" className="text-sm sm:text-base">
                      Comprovante do protocolo da operadora
                    </Label>
                    <div className="mt-2">
                      <label className="flex items-center gap-2 sm:gap-3 p-4 sm:p-4 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors active:bg-muted">
                        <Upload className="h-5 w-5 text-muted-foreground shrink-0" />
                        <span className="text-sm flex-1 truncate">
                          {files.carrierProtocol ? files.carrierProtocol.name : "Opcional - Clique para fazer upload"}
                        </span>
                        <input
                          id="carrierProtocolFile"
                          type="file"
                          accept="image/*,.pdf"
                          onChange={(e) => handleFileChange(e, "carrierProtocol")}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="photos" className="text-sm sm:text-base">
                      Fotos adicionais (local, etc)
                    </Label>
                    <div className="mt-2">
                      <label className="flex items-center gap-2 sm:gap-3 p-4 sm:p-4 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors active:bg-muted">
                        <Upload className="h-5 w-5 text-muted-foreground shrink-0" />
                        <span className="text-sm flex-1 truncate">
                          {files.photos
                            ? `${files.photos.length} arquivo(s) selecionado(s)`
                            : "Opcional - Múltiplas fotos"}
                        </span>
                        <input
                          id="photos"
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => handleFileChange(e, "photos")}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-start gap-3 sm:gap-4 mb-4">
                    <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold mb-2 text-base sm:text-lg">Revisão final</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Antes de enviar, confirme que todos os campos obrigatórios (*) estão preenchidos e que você
                        anexou todas as evidências necessárias. Após o envio, você receberá um número de protocolo e
                        atualizações por e-mail.
                      </p>
                    </div>
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-12 sm:h-auto text-base"
                    disabled={!isFormValid || isSubmitting}
                  >
                    {isSubmitting ? "Enviando..." : "Enviar sinistro"}
                  </Button>
                  {!isFormValid && (
                    <p className="text-xs text-destructive text-center mt-2">
                      Preencha todos os campos obrigatórios e anexe as evidências
                    </p>
                  )}
                </CardContent>
              </Card>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
