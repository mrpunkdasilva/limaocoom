"use client";

import { PROJECT_KITS, type ProjectKit } from "./data/kits.data";
import { useProducts } from "@/shared/hooks/use-products";
import { useCartStore } from "@/infrastructure/store/cart";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Flex } from "@/shared/components/ui/flex";
import { Grid } from "@/shared/components/ui/grid";
import { Stack } from "@/shared/components/ui/stack";
import { Box } from "@/shared/components/ui/box";
import { ArrowLeft, Cable, Check, Layers, MonitorSpeaker, Plus, Router, type LucideIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const KIT_ICONS: Record<string, LucideIcon> = {
  Cable,
  Router,
  MonitorSpeaker,
};

export default function KitsPage() {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const [addedKitId, setAddedKitId] = useState<string | null>(null);
  const { products } = useProducts();

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  const handleAddKit = (kit: ProjectKit) => {
    kit.items.forEach((item) => {
          const prod = products.find((p) => p.id === item.productId);
      if (prod) {
        for (let i = 0; i < item.quantity; i++) {
          addItem({
            id: prod.id ?? "",
            name: prod.name,
            price: prod.price,
            imageUrl: ""
          });
        }
      }
    });

    setAddedKitId(kit.id);
    setTimeout(() => {
      setAddedKitId(null);
      router.push('/cart');
    }, 1200);
  };

  return (
    <Flex direction="column" className="p-4 sm:p-6 pb-28 gap-8">
      {/* Header */}
      <Flex align="center" gap={3}>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.back()}
          aria-label="Voltar"
          className="h-9 w-9"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <Stack gap={1}>
          <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
            <Layers className="h-5 w-5 text-primary" />
            Kits Prontos para Obra
          </h1>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Soluções completas com 1 clique para sua instalação
          </p>
        </Stack>
      </Flex>

      {/* Kits List */}
      <Grid columns={1} gap={5} className="md:grid-cols-2 xl:grid-cols-3">
        {PROJECT_KITS.map((kit) => {
          const kitTotal = kit.items.reduce((acc, item) => {
            const prod = products.find((p) => p.id === item.productId);
            return acc + (prod ? prod.price * item.quantity : 0);
          }, 0);

          const isAdded = addedKitId === kit.id;
          const KitIcon = KIT_ICONS[kit.iconName] ?? Layers;

          return (
            <Card key={kit.id} className="flex flex-col overflow-hidden rounded-2xl">
              <CardContent className="flex flex-col gap-5 p-5 sm:p-6">
                {/* Header */}
                <Flex justify="between" align="start" gap={4}>
                  <Box className="min-w-0">
                    <Stack gap={1}>
                      <Badge variant="outline" className="text-[10px] text-emerald-600 border-emerald-500/40 bg-emerald-50 font-semibold">
                        {kit.badge}
                      </Badge>
                      <h2 className="font-bold text-lg leading-snug">{kit.title}</h2>
                      <p className="text-sm text-muted-foreground leading-relaxed">{kit.subtitle}</p>
                    </Stack>
                  </Box>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <KitIcon className="h-5 w-5" />
                  </span>
                </Flex>

                {/* Items list */}
                <Box className="rounded-xl border bg-accent/40 p-4 sm:p-5">
                  <Stack gap={4}>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Itens no Combo
                    </p>
                    <ul role="list" className="space-y-4">
                      {kit.items.map((item, idx) => {
                        const prod = products.find((p) => p.id === item.productId);
                        return (
                          <li key={idx} className="flex items-start gap-3 text-sm">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border bg-background text-xs font-bold text-primary mt-0.5">
                              {item.quantity}x
                            </span>
                            <span className="min-w-0 flex-1 space-y-1">
                              <span className="block font-medium leading-snug">
                                {prod ? prod.name : item.productId}
                              </span>
                              <span className="block text-sm font-bold text-muted-foreground">
                                {prod ? formatCurrency(prod.price * item.quantity) : ""}
                              </span>
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                    <p className="border-t pt-3 text-[11px] font-semibold text-emerald-600">
                      Você economiza {kit.discountPercentage}% neste kit
                    </p>
                  </Stack>
                </Box>

                {/* Total + CTA */}
                <Box className="mt-auto">
                  <Stack gap={4}>
                    <Flex justify="between" align="center" gap={3} className="border-t pt-4">
                      <span className="text-sm text-muted-foreground">Total do Kit</span>
                      <span className="text-xl font-extrabold text-emerald-600">
                        {formatCurrency(kitTotal)}
                      </span>
                    </Flex>
                    <Button
                      className="w-full h-12 rounded-xl font-bold text-sm gap-2"
                      onClick={() => handleAddKit(kit)}
                      disabled={isAdded}
                      aria-label={
                        isAdded
                          ? `Kit ${kit.title} adicionado ao orçamento`
                          : `Adicionar kit ${kit.title} ao orçamento`
                      }
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-4 w-4" /> Kit Adicionado!
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" /> Adicionar Kit Completo
                        </>
                      )}
                    </Button>
                  </Stack>
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Grid>
    </Flex>
  );
}
