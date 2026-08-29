"use client";

import { useCartStore } from "@/store/useCartStore";
import { useQuoteStore } from "@/store/useQuoteStore";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus, Trash2, Send, ShoppingCart, Ticket, Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function OrcamentoPage() {
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore();
  const { addQuote } = useQuoteStore();
  const [mounted, setMounted] = useState(false);

  // Coupon state
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setCoupon] = useState<{ code: string; discountPercent: number } | null>(null);
  const [couponError, setCouponError] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  const rawTotal = getTotal();
  const couponDiscountAmount = appliedCoupon ? (rawTotal * appliedCoupon.discountPercent) / 100 : 0;
  const subtotalWithDiscount = Math.max(0, rawTotal - couponDiscountAmount);

  const handleApplyCoupon = () => {
    setCouponError("");
    const code = couponInput.trim().toUpperCase();
    if (code === "PRIMEIRAOBRA") {
      setCoupon({ code: "PRIMEIRAOBRA", discountPercent: 5 });
      setCouponInput("");
    } else if (code === "INSTALADORVIP") {
      setCoupon({ code: "INSTALADORVIP", discountPercent: 10 });
      setCouponInput("");
    } else {
      setCouponError("Cupom inválido. Tente PRIMEIRAOBRA ou INSTALADORVIP.");
    }
  };

  const handleSaveToHistory = () => {
    addQuote({
      title: `Cotação Limão - ${new Date().toLocaleDateString('pt-BR')}`,
      total: subtotalWithDiscount,
      status: "sent",
      itemsCount: items.length,
      items: items.map(i => ({ name: i.name, quantity: i.quantity, price: i.price }))
    });
  };

  const generateWhatsAppLink = () => {
    handleSaveToHistory();
    const phone = "551132293799";
    let text = "Olá, sou instalador e gostaria de fechar o seguinte orçamento do APP Limão.com:%0A%0A";
    
    const savedProfile = typeof window !== "undefined" ? localStorage.getItem("limao-installer-profile") : null;
    let installerInfo = "";
    if (savedProfile) {
      try {
        const profile = JSON.parse(savedProfile);
        const name = profile?.name;
        const company = profile?.company;
        if (name) {
          installerInfo = `Instalador: ${name}${company ? ` - ${company}` : ""}`;
        }
      } catch {
        // ignore
      }
    }
    if (installerInfo) {
      text += `*${installerInfo}*%0A%0A`;
    }
    
    items.forEach(item => {
      text += `- ${item.quantity}x ${item.name} (${formatCurrency(item.price)})%0A`;
    });
    
    if (appliedCoupon) {
      text += `%0A*Cupom Aplicado: ${appliedCoupon.code} (${appliedCoupon.discountPercent}% OFF)*`;
    }
    
    text += `%0A*Total Final Limão: ${formatCurrency(subtotalWithDiscount)}*`;
    text += "%0A%0AGostaria de negociar condições de pagamento no Pix e verificar estoque.";
    
    return `https://wa.me/${phone}?text=${text}`;
  };

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] p-4 text-center">
        <div className="h-24 w-24 bg-muted rounded-full flex items-center justify-center mb-4">
          <ShoppingCart className="h-10 w-10 text-muted-foreground" />
        </div>
        <h2 className="text-xl font-bold">Seu orçamento está vazio</h2>
        <p className="text-muted-foreground mt-2 mb-6 text-sm">Navegue pelo catálogo e adicione produtos para gerar sua cotação.</p>
        <Button className="rounded-xl font-bold">
          <Link href="/">Ir para o Catálogo</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 p-4 sm:p-6 pb-28">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Orçamento do Instalador</h1>
        <p className="text-xs text-muted-foreground">
          Cotação de compra direta com a Loja Limão
        </p>
      </div>

      {/* Items List */}
      <div className="space-y-4">
        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider block px-1">
          Itens Selecionados ({items.length})
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {items.map((item) => (
            <Card key={item.id} className="overflow-hidden border border-emerald-500/25 shadow-xs bg-card">
              <CardContent className="relative flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-5 min-h-[8.5rem] sm:min-h-0">
                <div className="flex h-24 w-full sm:h-auto sm:w-24 md:w-28 items-center justify-center rounded-xl bg-accent/60 text-2xl font-bold text-primary flex-shrink-0">
                  {item.name.charAt(0)}
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2 min-w-0">
                  <div>
                    <h3 className="font-semibold text-sm sm:text-base line-clamp-2 leading-snug">{item.name}</h3>
                    <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">{formatCurrency(item.price)}/un</p>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-primary text-base sm:text-lg">
                      {formatCurrency(item.price * item.quantity)}
                    </span>

                    <div className="flex items-center gap-1 bg-muted rounded-xl p-1">
                      <button
                        onClick={() => item.quantity > 1 ? updateQuantity(item.id, item.quantity - 1) : removeItem(item.id)}
                        className="h-9 w-9 flex items-center justify-center rounded-lg bg-background active:scale-95 text-foreground"
                        aria-label="Diminuir quantidade"
                      >
                        {item.quantity === 1 ? <Trash2 className="h-4 w-4 text-destructive" /> : <Minus className="h-4 w-4" />}
                      </button>
                      <span className="text-sm font-bold w-5 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="h-9 w-9 flex items-center justify-center rounded-lg bg-background active:scale-95 text-primary"
                        aria-label="Aumentar quantidade"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Clear button below the cards */}
        <div className="flex justify-center pt-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={clearCart}
            className="text-destructive text-xs font-semibold h-9"
          >
            <Trash2 className="h-3.5 w-3.5 mr-1.5" /> Limpar Orçamento
          </Button>
        </div>
      </div>

      {/* Summary Section */}
      <div className="space-y-4">
        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider block px-1">
          Resumo do Orçamento
        </span>

        {/* Coupon System Section */}
        <Card className="p-4 sm:p-5 border-dashed bg-card space-y-3 rounded-2xl">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold flex items-center gap-1.5 text-foreground">
            <Ticket className="h-4 w-4 text-emerald-600" />
            Possui Cupom de Desconto?
          </span>
          {appliedCoupon && (
            <Badge variant="default" className="text-[10px] bg-emerald-600">
              <Check className="h-3 w-3 mr-1" /> {appliedCoupon.code} (-{appliedCoupon.discountPercent}%)
            </Badge>
          )}
        </div>

        {!appliedCoupon ? (
          <div className="flex gap-2">
            <Input
              placeholder="Digite o cupom..."
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              className="h-10 text-xs rounded-xl uppercase font-semibold"
            />
            <Button size="sm" onClick={handleApplyCoupon} className="h-10 px-4 text-xs font-bold rounded-xl">
              Aplicar
            </Button>
          </div>
        ) : (
          <button
            onClick={() => setCoupon(null)}
            className="text-[11px] text-destructive text-left underline font-semibold"
          >
            Remover cupom {appliedCoupon.code}
          </button>
        )}

        {couponError && <p className="text-[11px] text-destructive">{couponError}</p>}
        {!appliedCoupon && (
          <p className="text-[10px] text-muted-foreground">
            Exemplos: <strong className="text-foreground">PRIMEIRAOBRA</strong> (5% OFF) ou <strong className="text-foreground">INSTALADORVIP</strong> (10% OFF).
          </p>
        )}
      </Card>

      {/* Totals Card */}
      <Card className="overflow-hidden border border-border/60 rounded-2xl shadow-xs">
        <CardContent className="p-4 sm:p-5 divide-y divide-border/60">
          <div className="py-3 first:pt-0">
            <p className="text-xs text-muted-foreground">Subtotal dos Produtos</p>
            <p className="text-lg font-bold text-foreground mt-0.5">{formatCurrency(rawTotal)}</p>
          </div>
          {appliedCoupon && (
            <div className="py-3">
              <p className="text-xs text-emerald-600 font-semibold">Desconto Cupom ({appliedCoupon.code})</p>
              <p className="text-lg font-bold text-emerald-600 mt-0.5">-{formatCurrency(couponDiscountAmount)}</p>
            </div>
          )}

          <div className="py-3 pb-0">
            <p className="text-sm font-bold text-foreground">Total Estimado no Pix</p>
            <p className="text-3xl font-extrabold text-emerald-600 mt-1">{formatCurrency(subtotalWithDiscount)}</p>
            <p className="text-[11px] text-muted-foreground mt-1">Condições finais negociadas direto com a Limão</p>
          </div>
        </CardContent>
      </Card>

      <Button 
        className="w-full bg-[#25D366] hover:bg-[#1DA851] text-white py-4 px-4 text-sm sm:text-base font-bold rounded-2xl shadow-lg shadow-[#25d366]/20 transition-transform active:scale-95 min-h-14 h-auto whitespace-normal"
        onClick={() => window.open(generateWhatsAppLink(), "_blank")}
      >
        <Send className="mr-2 h-5 w-5 flex-shrink-0" />
        <span className="text-center leading-snug">Enviar Orçamento para a Limão no WhatsApp</span>
      </Button>

        <p className="text-[11px] text-center text-muted-foreground px-2">
          O estoque e as condições finais de pagamento serão confirmadas pelo vendedor da Limão.
        </p>
      </div>
    </div>
  );
}