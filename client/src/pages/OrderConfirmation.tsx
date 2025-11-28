import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { Link, useParams } from "wouter";

export default function OrderConfirmation() {
  const { orderId } = useParams<{ orderId: string }>();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12">
        <div className="container max-w-2xl">
          <Card className="text-center">
            <CardContent className="pt-12 pb-12">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-primary" />
              </div>

              <h1 className="text-3xl font-bold mb-4">Pedido Confirmado!</h1>
              
              <p className="text-muted-foreground text-lg mb-2">
                Seu pedido foi realizado com sucesso.
              </p>
              
              <p className="text-muted-foreground mb-8">
                Número do pedido: <span className="font-mono font-semibold text-foreground">#{orderId}</span>
              </p>

              <div className="bg-muted/50 rounded-lg p-6 mb-8 text-left">
                <h2 className="font-semibold mb-3">Próximos Passos</h2>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                    <span>Você receberá um e-mail de confirmação com os detalhes do pedido</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                    <span>Entraremos em contato em breve para confirmar o pagamento e envio</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                    <span>O prazo de entrega será informado após a confirmação</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/catalogo">
                  <Button size="lg" variant="outline">
                    Continuar Comprando
                  </Button>
                </Link>
                <Link href="/">
                  <Button size="lg">
                    Voltar ao Início
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
