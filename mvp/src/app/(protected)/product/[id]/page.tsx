"use client";

import { useProduct } from "@/shared/hooks/use-product";
import { useProducts } from "@/shared/hooks/use-products";
import { useCartStore } from "@/infrastructure/store/cart";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Flex } from "@/shared/components/ui/flex";
import { Stack } from "@/shared/components/ui/stack";
import { Box } from "@/shared/components/ui/box";
import { ArrowLeft, ShoppingCart, Check, Plus, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addItem, items } = useCartStore();
  const [added, setAdded] = useState(false);

  const productId = params.id as string;
  const { product, isLoading, error } = useProduct(productId);
  const { products: allProducts } = useProducts();

  const inCartItem = product ? items.find((i) => i.id === product.id) : undefined;

  const handleAddToCart = (p: { id?: string; name: string; price: number }) => {
    addItem({
      id: p.id ?? "",
      name: p.name,
      price: p.price,
      imageUrl: ""
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  if (isLoading) {
    return (
      <Flex direction="column" gap={8} className="p-4 sm:p-6 pb-32">
        <Box className="text-center p-8 text-muted-foreground text-sm">Carregando produto...</Box>
      </Flex>
    );
  }

  if (!product) {
    return (
      <Stack gap={4} className="p-6 text-center">
        <h1 className="text-xl font-bold">Produto não encontrado</h1>
        <p className="text-sm text-muted-foreground">
          {error || "O produto solicitado não existe ou foi removido do catálogo."}
        </p>
        <Button onClick={() => router.push('/')}>Voltar ao início</Button>
      </Stack>
    );
  }

  const specs = product.specs
    ? Object.entries(product.specs).map(([key, value]) => ({ key, value }))
    : [];

  const recommendedProducts = allProducts.filter(
    (p) => p.id !== product.id && p.categoryName === product.categoryName
  ).slice(0, 3);

  return (
    <Flex direction="column" gap={8} className="p-4 sm:p-6 pb-32">
      {/* Top bar with back button */}
      <Flex justify="between" align="center">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <Badge variant="outline" className="text-xs uppercase tracking-wider font-semibold">
          {product.categoryName || product.categoryId || "Produto"}
        </Badge>
      </Flex>

      {/* Product Image Badge */}
      <Box className="w-full h-52 bg-accent/60 rounded-2xl flex items-center justify-center font-bold text-6xl text-primary shadow-inner">
        {product.name.charAt(0)}
      </Box>

      {/* Title & SKU */}
      <Stack gap={1}>
        <span className="text-xs font-medium text-muted-foreground">SKU: {product.sku}</span>
        <h1 className="text-xl font-bold tracking-tight leading-tight">{product.name}</h1>
      </Stack>

      {/* Price section */}
      <Box className="bg-card p-5 rounded-xl border flex flex-col gap-1.5">
        <span className="text-xs text-muted-foreground">Preço para Instalador</span>
        <Flex align="baseline" gap={2}>
          <span className="text-3xl font-extrabold text-primary">{formatCurrency(product.price)}</span>
          <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
            5% OFF no PIX
          </span>
        </Flex>
        <p className="text-[11px] text-muted-foreground mt-1">
          Ou em até 6x sem juros no cartão de crédito na loja.
        </p>
      </Box>

      {/* Description */}
      <Stack gap={3}>
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Descrição Técnica</h2>
        <p className="text-sm text-foreground/90 leading-relaxed bg-card p-3 rounded-xl border">
          {product.description}
        </p>
      </Stack>

      {/* Technical Specs */}
      {specs.length > 0 && (
        <Stack gap={3}>
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Especificações</h2>
          <Box className="bg-card rounded-xl border divide-y overflow-hidden text-xs">
            {specs.map((spec, idx) => (
              <Flex justify="between" key={idx} className="p-3">
                <span className="font-semibold text-muted-foreground">{spec.key}</span>
                <span className="text-foreground text-right">{spec.value}</span>
              </Flex>
            ))}
          </Box>
        </Stack>
      )}

      {/* Cross-Sell Recommendations */}
      {recommendedProducts.length > 0 && (
        <Stack gap={3} className="pt-2">
          <Flex align="center" gap={2}>
            <Sparkles className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Recomendado para esta infraestrutura
            </h2>
          </Flex>
          <Flex direction="column" gap={2}>
            {recommendedProducts.map((rec) => (
              <Card key={rec.id} className="overflow-hidden border shadow-xs bg-accent/20">
                <CardContent className="p-3 flex items-center justify-between gap-3">
                  <Box className="h-12 w-12 bg-accent rounded flex items-center justify-center font-bold text-primary flex-shrink-0">
                    {rec.name.charAt(0)}
                  </Box>
                  <Box className="flex-1 min-w-0">
                    <Link href={`/product/${rec.id}`} className="font-semibold text-xs line-clamp-1 hover:underline">
                      {rec.name}
                    </Link>
                    <span className="text-xs font-bold text-primary block mt-0.5">{formatCurrency(rec.price)}</span>
                  </Box>
                  <Button size="sm" variant="outline" className="h-8 text-xs" onClick={() => handleAddToCart(rec)}>
                    <Plus className="h-3 w-3 mr-1" />
                    Adicionar
                  </Button>
                </CardContent>
              </Card>
            ))}
          </Flex>
        </Stack>
      )}

      {/* Assurance banner */}
      <Flex align="center" gap={2} className="text-xs text-muted-foreground bg-muted p-4 rounded-xl">
        <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0" />
        <span>Garantia oficial Limão.Coom com suporte técnico especializado para instaladores.</span>
      </Flex>

      {/* Floating Action Button Bar */}
      <Box className="fixed bottom-16 left-0 right-0 p-3 bg-background/95 backdrop-blur border-t border-x border-border/40 max-w-md mx-auto z-40">
        <Flex gap={2} className="w-full">
          <Button
            className="flex-1 min-w-0 h-12 rounded-xl text-xs sm:text-sm font-bold shadow-md px-2"
            onClick={() => handleAddToCart(product)}
          >
            {added ? (
              <>
                <Check className="mr-1.5 h-4 w-4 flex-shrink-0" />
                <span className="truncate">Adicionado!</span>
              </>
            ) : (
              <>
                <ShoppingCart className="mr-1.5 h-4 w-4 flex-shrink-0" />
                <span className="truncate">Adicionar ao Orçamento</span>
              </>
            )}
          </Button>
          {inCartItem && (
            <Button
              variant="secondary"
              className="h-12 px-3 rounded-xl text-xs font-bold flex-shrink-0"
              onClick={() => router.push('/cart')}
            >
              Ver Orçamento ({inCartItem.quantity})
            </Button>
          )}
        </Flex>
      </Box>
    </Flex>
  );
}
