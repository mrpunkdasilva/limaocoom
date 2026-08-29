"use client";

import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Cable, Router, MonitorSpeaker, Box, Flame, Plus, Layers, HelpCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCartStore } from "@/store/useCartStore"
import { PRODUCTS_DATA, Product } from "@/lib/products"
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

  const handleAdd = (e: React.MouseEvent, product: Product) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: ""
    });
  };

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  return (
    <div className="flex flex-col gap-8 p-4 sm:p-6 pb-12">
      {/* 1. Simple Header Banner */}
      <section className="bg-card border rounded-2xl p-5 shadow-xs space-y-2">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Olá, Instalador!</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Sua central de projetos e cotações de campo</p>
        </div>
      </section>

      {/* 2. Search & Quick Tags */}
      <section className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="O que você precisa para a obra hoje?"
            className="pl-9 h-11 bg-card border-muted shadow-none rounded-xl text-xs"
            onClick={() => router.push('/search')}
            readOnly
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[11px]">
          <span className="text-muted-foreground font-semibold flex-shrink-0">Mais buscados:</span>
          {quickSearchTags.map((tag) => (
            <Link key={tag} href={`/search?q=${encodeURIComponent(tag)}`}>
              <Badge variant="secondary" className="whitespace-nowrap rounded-lg font-normal cursor-pointer hover:bg-primary/10">
                {tag}
              </Badge>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Categories Navigation */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-base font-bold tracking-tight">Categorias Técnicas</h2>
          <Link href="/search" className="text-xs text-primary font-semibold flex items-center gap-0.5">
            Ver todas <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {categories.map((cat, i) => (
            <Link key={i} href={`/search?category=${encodeURIComponent(cat.name)}`}>
              <div className="flex flex-col items-center gap-2 cursor-pointer group">
                <div className="flex h-14 w-full sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-accent group-hover:bg-primary/20 transition-colors shadow-xs">
                  {cat.icon}
                </div>
                <span className="text-[11px] sm:text-sm font-semibold text-center line-clamp-2">{cat.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Kits de Projeto Banner Link */}
      <section className="space-y-4">
        <Link href="/kits" className="block">
          <Card className="cursor-pointer border-primary/30 bg-primary/5 hover:bg-primary/10 transition-colors p-3.5 rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-primary text-primary-foreground font-bold flex-shrink-0">
                <Layers className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm text-foreground flex items-center gap-1.5">
                  Kits Prontos para Obra
                  <span className="text-[10px] font-semibold bg-primary text-primary-foreground px-1.5 py-0.5 rounded-full">Combo</span>
                </h3>
                <p className="text-xs text-muted-foreground leading-tight mt-0.5">
                  Combos completos de passagem de fibra, rack e cabeamento estruturado.
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-primary flex-shrink-0" />
            </div>
          </Card>
        </Link>
      </section>

      {/* 5. Destaques da Loja Limão */}
      <section className="space-y-4">
        <div className="flex items-center gap-1.5">
          <Flame className="h-5 w-5 text-destructive" />
          <h2 className="text-base font-bold tracking-tight">Equipamentos em Destaque</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {PRODUCTS_DATA.map((item) => (
            <Link key={item.id} href={`/product/${item.id}`} className="block">
              <Card className="h-full overflow-hidden border border-emerald-500/25 shadow-xs bg-card hover:border-emerald-500/50 hover:bg-accent/10 transition-colors">
                <CardContent className="relative flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-5 min-h-[8.5rem] sm:min-h-0">
                  <div className="flex h-24 w-full sm:h-auto sm:w-24 md:w-28 lg:w-24 items-center justify-center rounded-xl bg-accent/60 text-2xl font-bold text-primary flex-shrink-0">
                    {item.name.charAt(0)}
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-2 min-w-0">
                    <div>
                      {item.badge && (
                        <Badge variant="outline" className="text-[9px] sm:text-[10px] py-0 px-1.5 h-4 mb-1 border-primary/30 text-primary">
                          {item.badge}
                        </Badge>
                      )}
                      <h3 className="font-semibold text-sm sm:text-base line-clamp-2 leading-snug">{item.name}</h3>
                      <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">SKU: {item.sku}</p>
                    </div>
                    <div className="flex items-center justify-between gap-2">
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
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Consultoria Técnica Banner */}
      <section className="bg-primary/10 border border-primary/20 rounded-2xl p-5 text-xs space-y-3">
        <div className="flex items-center gap-2 text-primary font-bold">
          <HelpCircle className="h-4 w-4" />
          <span>Dúvidas no dimensionamento?</span>
        </div>
        <p className="text-muted-foreground">
          Fale com a equipe de consultoria técnica da Limão.Coom direto no WhatsApp e tire dúvidas do seu projeto.
        </p>
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full mt-1 border-primary/40 text-primary hover:bg-primary/10 font-bold rounded-xl text-xs"
          onClick={() => window.open("https://wa.me/551132293799?text=Olá,%20sou%20instalador%20e%20preciso%20de%20consultoria%20técnica%20para%20um%20projeto.", "_blank")}
        >
          Falar com Consultor Técnico
        </Button>
      </section>
    </div>
  )
}
