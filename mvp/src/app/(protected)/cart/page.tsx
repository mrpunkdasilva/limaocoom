"use client";
import { useCartStore } from "@/infrastructure/store/cart";

import { useQuoteStore } from "@/infrastructure/store/quote";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Badge } from "@/shared/components/ui/badge";
import { Flex } from "@/shared/components/ui/flex";
import { Grid } from "@/shared/components/ui/grid";
import { Stack } from "@/shared/components/ui/stack";
import { Box } from "@/shared/components/ui/box";
import { Minus, Plus, Trash2, Send, ShoppingCart, Ticket, Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { openWhatsApp } from "@/core/utils/whatsapp";

interface InstallerProfile {
  name?: string;
  company?: string;
}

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

  const generateWhatsAppMessage = () => {
    handleSaveToHistory();
    const phone = "551132293799";
    let text = "Olá, sou instalador e gostaria de fechar o seguinte orçamento do APP Limão.com:\n\n";

    const savedProfile = typeof window !== "undefined" ? localStorage.getItem("limao-installer-profile") : null;
    let installerInfo = "";
    if (savedProfile) {
      try {
        const profile: InstallerProfile = JSON.parse(savedProfile);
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
      text += `*${installerInfo}*\n\n`;
    }

    items.forEach(item => {
      text += `- ${item.quantity}x ${item.name} (${formatCurrency(item.price)})\n`;
    });

    if (appliedCoupon) {
      text += `\n*Cupom Aplicado: ${appliedCoupon.code} (${appliedCoupon.discountPercent}% OFF)*`;
    }

    text += `\n*Total Final Limão: ${formatCurrency(subtotalWithDiscount)}*`;
    text += "\n\nGostaria de negociar condições de pagamento no Pix e verificar estoque.";

    return { phone, message: text };
  };

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <Flex direction="column" align="center" justify="center" className="h-[70vh] p-4 text-center">
        <Box className="h-24 w-24 bg-muted rounded-full flex items-center justify-center mb-4">
          <ShoppingCart className="h-10 w-10 text-muted-foreground" />
        </Box>
        <h2 className="text-xl font-bold">Seu orçamento está vazio</h2>
        <p className="text-muted-foreground mt-2 mb-6 text-sm">Navegue pelo catálogo e adicione produtos para gerar sua cotação.</p>
        <Button className="rounded-xl font-bold">
          <Link href="/">Ir para o Catálogo</Link>
        </Button>
      </Flex>
    );
  }

  return (
    <Flex direction="column" gap={8} className="p-4 sm:p-6 pb-28">
      {/* Header */}
      <Stack gap={1}>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Orçamento do Instalador</h1>
        <p className="text-xs text-muted-foreground">
          Cotação de compra direta com a Loja Limão
        </p>
      </Stack>

      {/* Items List */}
      <Stack gap={4}>
        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider block px-1">
          Itens Selecionados ({items.length})
        </span>

        <Grid columns={1} gap={3} className="sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
          {items.map((item) => (
            <Card key={item.id} className="overflow-hidden border border-emerald-500/25 shadow-xs bg-card">
              <CardContent className="relative flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-5 min-h-[8.5rem] sm:min-h-0">
                <Flex align="center" justify="center" className="flex h-24 w-full sm:h-auto sm:w-24 md:w-28 rounded-xl bg-accent/60 text-2xl font-bold text-primary flex-shrink-0">
                  {item.name.charAt(0)}
                </Flex>
                <Flex direction="column" justify="between" gap={2} className="flex-1 min-w-0">
                  <Box>
                    <h3 className="font-semibold text-sm sm:text-base line-clamp-2 leading-snug">{item.name}</h3>
                    <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">{formatCurrency(item.price)}/un</p>
                  </Box>

                  <Flex align="center" justify="between" gap={2}>
                    <span className="font-bold text-primary text-base sm:text-lg">
                      {formatCurrency(item.price * item.quantity)}
                    </span>

                    <Flex align="center" gap={1} className="bg-muted rounded-xl p-1">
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
                    </Flex>
                  </Flex>
                </Flex>
              </CardContent>
            </Card>
          ))}
        </Grid>

        {/* Clear button below the cards */}
        <Flex justify="center" className="pt-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={clearCart}
            className="text-destructive text-xs font-semibold h-9"
          >
            <Trash2 className="h-3.5 w-3.5 mr-1.5" /> Limpar Orçamento
          </Button>
        </Flex>
      </Stack>

      {/* Summary Section */}
      <Stack gap={4}>
        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider block px-1">
          Resumo do Orçamento
        </span>

        {/* Coupon System Section */}
        <Card className="p-4 sm:p-5 border-dashed bg-card rounded-2xl">
          <Stack gap={3}>
            <Flex justify="between" align="center">
              <span className="text-xs font-bold flex items-center gap-1.5 text-foreground">
                <Ticket className="h-4 w-4 text-emerald-600" />
                Possui Cupom de Desconto?
              </span>
              {appliedCoupon && (
                <Badge variant="default" className="text-[10px] bg-emerald-600">
                  <Check className="h-3 w-3 mr-1" /> {appliedCoupon.code} (-{appliedCoupon.discountPercent}%)
                </Badge>
              )}
            </Flex>

            {!appliedCoupon ? (
              <Flex gap={2}>
                <Input
                  placeholder="Digite o cupom..."
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="h-10 text-xs rounded-xl uppercase font-semibold"
                />
                <Button size="sm" onClick={handleApplyCoupon} className="h-10 px-4 text-xs font-bold rounded-xl">
                  Aplicar
                </Button>
              </Flex>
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
          </Stack>
        </Card>

        {/* Totals Card */}
        <Card className="overflow-hidden border border-border/60 rounded-2xl shadow-xs">
          <CardContent className="p-4 sm:p-5 divide-y divide-border/60">
            <Box className="py-3 first:pt-0">
              <p className="text-xs text-muted-foreground">Subtotal dos Produtos</p>
              <p className="text-lg font-bold text-foreground mt-0.5">{formatCurrency(rawTotal)}</p>
            </Box>
            {appliedCoupon && (
              <Box className="py-3">
                <p className="text-xs text-emerald-600 font-semibold">Desconto Cupom ({appliedCoupon.code})</p>
                <p className="text-lg font-bold text-emerald-600 mt-0.5">-{formatCurrency(couponDiscountAmount)}</p>
              </Box>
            )}

            <Box className="py-3 pb-0">
              <p className="text-sm font-bold text-foreground">Total Estimado no Pix</p>
              <p className="text-3xl font-extrabold text-emerald-600 mt-1">{formatCurrency(subtotalWithDiscount)}</p>
              <p className="text-[11px] text-muted-foreground mt-1">Condições finais negociadas direto com a Limão</p>
            </Box>
          </CardContent>
        </Card>

        <Button 
          className="w-full bg-[#25D366] hover:bg-[#1DA851] text-white py-4 px-4 text-sm sm:text-base font-bold rounded-2xl shadow-lg shadow-[#25d366]/20 transition-transform active:scale-95 min-h-14 h-auto whitespace-normal"
          onClick={() => {
            const { phone, message } = generateWhatsAppMessage();
            openWhatsApp(phone, message);
          }}
        >
          <Send className="mr-2 h-5 w-5 flex-shrink-0" />
          <span className="text-center leading-snug">Enviar Orçamento para a Limão no WhatsApp</span>
        </Button>

        <p className="text-[11px] text-center text-muted-foreground px-2">
          O estoque e as condições finais de pagamento serão confirmadas pelo vendedor da Limão.
        </p>
      </Stack>
    </Flex>
  );
}
