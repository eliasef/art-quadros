import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Instagram, MessageCircle, Mail } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12">
        <div className="container max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Entre em Contato
            </h1>
            <p className="text-muted-foreground text-lg">
              Estamos aqui para ajudar! Escolha o canal de sua preferência
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Card className="group hover:border-primary/50 transition-all cursor-pointer">
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-2xl font-semibold mb-2">WhatsApp</h2>
                  <p className="text-muted-foreground mb-4">
                    Fale conosco diretamente pelo WhatsApp
                  </p>
                  <p className="text-primary font-medium">
                    (11) 99999-9999
                  </p>
                </CardContent>
              </a>
            </Card>

            <Card className="group hover:border-primary/50 transition-all cursor-pointer">
              <a
                href="https://instagram.com/artquadros"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Instagram className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-2xl font-semibold mb-2">Instagram</h2>
                  <p className="text-muted-foreground mb-4">
                    Siga-nos e veja nossas novidades
                  </p>
                  <p className="text-primary font-medium">
                    @artquadros
                  </p>
                </CardContent>
              </a>
            </Card>
          </div>

          <Card>
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold mb-2">E-mail</h2>
                  <p className="text-muted-foreground mb-3">
                    Para dúvidas, orçamentos ou pedidos personalizados, envie um e-mail para:
                  </p>
                  <a
                    href="mailto:contato@artquadros.com.br"
                    className="text-primary font-medium hover:underline"
                  >
                    contato@artquadros.com.br
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-12 bg-muted/50 rounded-lg p-8">
            <h2 className="text-2xl font-semibold mb-4 text-center">
              Horário de Atendimento
            </h2>
            <div className="grid md:grid-cols-2 gap-6 text-center">
              <div>
                <p className="font-medium mb-2">Segunda a Sexta</p>
                <p className="text-muted-foreground">9h às 18h</p>
              </div>
              <div>
                <p className="font-medium mb-2">Sábado</p>
                <p className="text-muted-foreground">9h às 13h</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
