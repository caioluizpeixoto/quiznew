
import { ShieldCheck, BadgeCheck, CreditCard, Landmark, Barcode } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full bg-card/50 border-t border-secondary/30 mt-16 py-8">
      <div className="container mx-auto max-w-4xl px-4 text-center text-muted-foreground">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div className="flex flex-col items-center gap-2">
            <ShieldCheck className="h-8 w-8 text-primary" />
            <h4 className="font-semibold text-foreground">Compra 100% Segura</h4>
            <p className="text-sm">Seus dados estão protegidos.</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <BadgeCheck className="h-8 w-8 text-primary" />
            <h4 className="font-semibold text-foreground">Garantia de 7 Dias</h4>
            <p className="text-sm">Satisfação ou seu dinheiro de volta.</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <h4 className="font-semibold text-foreground">Pagamentos Protegidos</h4>
            <div className="flex items-center gap-4 mt-1">
              <CreditCard className="h-6 w-6" title="Cartão de Crédito" />
              <Landmark className="h-6 w-6" title="PIX" />
              <Barcode className="h-6 w-6" title="Boleto" />
            </div>
          </div>
        </div>
        <div className="border-t border-secondary/30 pt-6">
          <p className="text-xs">
            © 2025 Ninar+ — Todos os direitos reservados.
          </p>
          <p className="text-xs mt-1">
            Este site não é afiliado ao Facebook™ ou Instagram™. Garantia incondicional de 7 dias.
          </p>
        </div>
      </div>
    </footer>
  );
}
