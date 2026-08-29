"use client";

import { PRODUCTS_DATA, PROJECT_KITS, ProjectKit } from "@/lib/products";
import { useCartStore } from "@/store/useCartStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  const handleAddKit = (kit: ProjectKit) => {
    kit.items.forEach((item) => {
      const prod = PRODUCTS_DATA.find((p) => p.id === item.productId);
      if (prod) {
        for (let i = 0; i < item.quantity; i++) {
          addItem({
            id: prod.id,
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
    <div className="flex flex-col p-4 sm:p-6 pb-28 gap-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.back()}
          aria-label="Voltar"
          className="h-9 w-9"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="space-y-1">
          <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
            <Layers className="h-5 w-5 text-primary" />
            Kits Prontos para Obra
          </h1>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Soluções completas com 1 clique para sua instalação
          </p>
        </div>
      </div>

      {/* Kits List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {PROJECT_KITS.map((kit) => {
          const kitTotal = kit.items.reduce((acc, item) => {
            const prod = PRODUCTS_DATA.find((p) => p.id === item.productId);
            return acc + (prod ? prod.price * item.quantity : 0);
          }, 0);

          const isAdded = addedKitId === kit.id;
          const KitIcon = KIT_ICONS[kit.iconName] ?? Layers;

          return (
            <Card key={kit.id} className="flex flex-col overflow-hidden rounded-2xl">
              <CardContent className="flex flex-col gap-5 p-5 sm:p-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 space-y-1.5">
                    <Badge variant="outline" className="text-[10px] text-emerald-600 border-emerald-500/40 bg-emerald-50 font-semibold">
                      {kit.badge}
                    </Badge>
                    <h2 className="font-bold text-lg leading-snug">{kit.title}</h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">{kit.subtitle}</p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <KitIcon className="h-5 w-5" />
                  </span>
                </div>

                {/* Items list */}
                <div className="rounded-xl border bg-accent/40 p-4 sm:p-5 space-y-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Itens no Combo
                  </p>
                  <ul role="list" className="space-y-4">
                    {kit.items.map((item, idx) => {
                      const prod = PRODUCTS_DATA.find((p) => p.id === item.productId);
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
                </div>

                {/* Total + CTA */}
                <div className="mt-auto space-y-4">
                  <div className="flex items-center justify-between gap-3 border-t pt-4">
                    <span className="text-sm text-muted-foreground">Total do Kit</span>
                    <span className="text-xl font-extrabold text-emerald-600">
                      {formatCurrency(kitTotal)}
                    </span>
                  </div>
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
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}