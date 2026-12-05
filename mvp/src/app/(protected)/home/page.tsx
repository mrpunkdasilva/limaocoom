"use client";

import { Input } from "@/shared/components/ui/input"
import { Card, CardContent } from "@/shared/components/ui/card"
import { Badge } from "@/shared/components/ui/badge"
import { Search, Cable, Router, MonitorSpeaker, Box, Flame, Plus, Layers, HelpCircle, ArrowRight } from "lucide-react"
import { Button } from "@/shared/components/ui/button"
import { Flex } from "@/shared/components/ui/flex"
import { Grid } from "@/shared/components/ui/grid"
import { Stack } from "@/shared/components/ui/stack"
import { Box as DesignBox } from "@/shared/components/ui/box"
import { useCartStore } from "@/infrastructure/store/cart"
import { useProducts } from "@/shared/hooks/use-products"
import { openWhatsApp } from "@/core/utils/whatsapp"
import Link from "next/link"
import { useRouter } from "next/navigation"

const categories = [
  { name: "Fibra Óptica", icon: <Cable className="h-6 w-6 text-primary" /> },
  { name: "Cabos", icon: <Box className="h-6 w-6 text-primary" /> },
  { name: "Redes/AP", icon: <Router className="h-6 w-6 text-primary" /> },
  { name: "A/V", icon: <MonitorSpeaker className="h-6 w-6 text-primary" /> },
];

const quickSearchTags = ["Cat.6 Cobre", "Fibra 12FO", "HDMI 4K", "Switch PoE"];

export default function Home() {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const { products: featuredProducts, isLoading } = useProducts();

  const handleAdd = (e: React.MouseEvent, product: { id?: string; name: string; price: number }) => {
    e.preventDefault();
    e.stopPropagation();
      addItem({
      id: product.id ?? "",
      name: product.name,
      price: product.price,
      imageUrl: ""
    });
  };

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  return (
    <Flex direction="column" gap={8} className="p-4 sm:p-6 pb-12">
      {/* 1. Simple Header Banner */}
      <section className="bg-card border rounded-2xl p-5 shadow-xs">
        <Stack gap={2}>
          <DesignBox>
            <h1 className="text-xl font-bold tracking-tight">Olá, Instalador!</h1>
            <p className="text-xs text-muted-foreground mt-0.5">Sua central de projetos e cotações de campo</p>
          </DesignBox>
        </Stack>
      </section>

      {/* 2. Search & Quick Tags */}
      <Stack gap={4}>
        <DesignBox className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="O que você precisa para a obra hoje?"
            className="pl-9 h-11 bg-card border-muted shadow-none rounded-xl text-xs"
            onClick={() => router.push('/search')}
            readOnly
          />
        </DesignBox>
        <Flex align="center" gap={1} className="overflow-x-auto pb-1 scrollbar-none text-[11px]">
          <span className="text-muted-foreground font-semibold flex-shrink-0">Mais buscados:</span>
          {quickSearchTags.map((tag) => (
            <Link key={tag} href={`/search?q=${encodeURIComponent(tag)}`}>
              <Badge variant="secondary" className="whitespace-nowrap rounded-lg font-normal cursor-pointer hover:bg-primary/10">
                {tag}
              </Badge>
            </Link>
          ))}
        </Flex>
      </Stack>

      {/* 3. Categories Navigation */}
      <Stack gap={4}>
        <Flex justify="between" align="center">
          <h2 className="text-base font-bold tracking-tight">Categorias Técnicas</h2>
          <Link href="/search" className="text-xs text-primary font-semibold flex items-center gap-0.5">
            Ver todas <ArrowRight className="h-3 w-3" />
          </Link>
        </Flex>
        <Grid columns={2} gap={3} className="sm:grid-cols-4 sm:gap-4">
          {categories.map((cat, i) => (
            <Link key={i} href={`/search?category=${encodeURIComponent(cat.name)}`}>
              <Flex direction="column" align="center" gap={2} className="cursor-pointer group">
                <Flex align="center" justify="center" className="flex h-14 w-full sm:h-20 sm:w-20 rounded-2xl bg-accent group-hover:bg-primary/20 transition-colors shadow-xs">
                  {cat.icon}
                </Flex>
                <span className="text-[11px] sm:text-sm font-semibold text-center line-clamp-2">{cat.name}</span>
              </Flex>
            </Link>
          ))}
        </Grid>
      </Stack>

      {/* 4. Kits de Projeto Banner Link */}
      <Stack gap={4}>
        <Link href="/kits" className="block">
          <Card className="cursor-pointer border-primary/30 bg-primary/5 hover:bg-primary/10 transition-colors p-3.5 rounded-2xl">
            <Flex align="center" gap={3}>
              <DesignBox className="p-2.5 rounded-xl bg-primary text-primary-foreground font-bold flex-shrink-0">
                <Layers className="h-5 w-5" />
              </DesignBox>
              <DesignBox className="flex-1 min-w-0">
                <h3 className="font-bold text-sm text-foreground flex items-center gap-1.5">
                  Kits Prontos para Obra
                  <span className="text-[10px] font-semibold bg-primary text-primary-foreground px-1.5 py-0.5 rounded-full">Combo</span>
                </h3>
                <p className="text-xs text-muted-foreground leading-tight mt-0.5">
                  Combos completos de passagem de fibra, rack e cabeamento estruturado.
                </p>
              </DesignBox>
              <ArrowRight className="h-4 w-4 text-primary flex-shrink-0" />
            </Flex>
          </Card>
        </Link>
      </Stack>

      {/* 5. Destaques da Loja Limão */}
      <Stack gap={4}>
        <Flex align="center" gap={1}>
          <Flame className="h-5 w-5 text-destructive" />
          <h2 className="text-base font-bold tracking-tight">Equipamentos em Destaque</h2>
        </Flex>

        {isLoading ? (
          <Box className="text-center p-8 text-muted-foreground text-sm">Carregando produtos...</Box>
        ) : (
          <Grid columns={1} gap={3} className="sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-4">
            {featuredProducts.map((item) => (
              <Link key={item.id} href={`/product/${item.id}`} className="block">
                <Card className="h-full overflow-hidden border border-emerald-500/25 shadow-xs bg-card hover:border-emerald-500/50 hover:bg-accent/10 transition-colors">
                  <CardContent className="relative flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-5 min-h-[8.5rem] sm:min-h-0">
                    <Flex align="center" justify="center" className="flex h-24 w-full sm:h-auto sm:w-24 md:w-28 lg:w-24 rounded-xl bg-accent/60 text-2xl font-bold text-primary flex-shrink-0">
                      {item.name.charAt(0)}
                    </Flex>
                    <Flex direction="column" justify="between" gap={2} className="flex-1 min-w-0">
                      <DesignBox>
                        {item.isHighlight && (
                          <Badge variant="outline" className="text-[9px] sm:text-[10px] py-0 px-1.5 h-4 mb-1 border-primary/30 text-primary">
                            Destaque
                          </Badge>
                        )}
                        <h3 className="font-semibold text-sm sm:text-base line-clamp-2 leading-snug">{item.name}</h3>
                        <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">SKU: {item.sku}</p>
                      </DesignBox>
                      <Flex align="center" justify="between" gap={2}>
                        <span className="font-bold text-primary text-base sm:text-lg">
                          {formatCurrency(item.price)}
                        </span>
                        <Button
                          size="icon"
                          className="h-11 w-11 rounded-full shadow-md flex-shrink-0"
                          onClick={(e) => handleAdd(e, item)}
                          aria-label={`Adicionar ${item.name} ao orçamento`}
                        >
                          <Plus className="h-5 w-5" />
                        </Button>
                      </Flex>
                    </Flex>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </Grid>
        )}
      </Stack>

      {/* 6. Consultoria Técnica Banner */}
      <section className="bg-primary/10 border border-primary/20 rounded-2xl p-5 text-xs">
        <Stack gap={3}>
          <Flex align="center" gap={2} className="text-primary font-bold">
            <HelpCircle className="h-4 w-4" />
            <span>Dúvidas no dimensionamento?</span>
          </Flex>
          <p className="text-muted-foreground">
            Fale com a equipe de consultoria técnica da Limão.Coom direto no WhatsApp e tire dúvidas do seu projeto.
          </p>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full mt-1 border-primary/40 text-primary hover:bg-primary/10 font-bold rounded-xl text-xs"
            onClick={() =>
              openWhatsApp(
                "551132293799",
                "Olá, sou instalador e preciso de consultoria técnica para um projeto.",
              )
            }
          >
            Falar com Consultor Técnico
          </Button>
        </Stack>
      </section>
    </Flex>
  )
}
