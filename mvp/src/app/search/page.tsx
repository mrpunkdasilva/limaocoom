"use client";

import { PRODUCTS_DATA, Product } from "@/lib/products";
import { useCartStore } from "@/store/useCartStore";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, MapPin } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || null;

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(initialCategory);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const q = searchParams.get("q");
    const cat = searchParams.get("category");
    if (q !== null) setQuery(q);
    if (cat !== null) setSelectedCategory(cat);
  }, [searchParams]);

  const categories = ["Todos", "Fibra Óptica", "Cabos", "A/V", "Redes/AP"];

  const filteredProducts = PRODUCTS_DATA.filter((product) => {
    const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.sku.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase());
    
    const matchesCategory = selectedCategory === null || selectedCategory === "Todos" || product.category === selectedCategory;

    return matchesQuery && matchesCategory;
  });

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
    <div className="flex flex-col p-4 sm:p-6 pb-28 gap-8">
      {/* Search Input Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar produto, categoria, SKU..."
          className="pl-9 h-11 bg-card border-muted shadow-none rounded-xl"
          autoFocus
        />
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => {
          const isActive = (selectedCategory === cat) || (cat === "Todos" && selectedCategory === null);
          return (
            <Badge
              key={cat}
              variant={isActive ? "default" : "outline"}
              className="cursor-pointer whitespace-nowrap px-3 py-1.5 text-xs rounded-lg"
              onClick={() => setSelectedCategory(cat === "Todos" ? null : cat)}
            >
              {cat}
            </Badge>
          );
        })}
      </div>

      {/* Results Header */}
      <div className="flex justify-between items-center px-1">
        <span className="text-xs font-semibold text-muted-foreground">
          {filteredProducts.length} produto(s) encontrado(s)
        </span>
      </div>

      {/* Products List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {filteredProducts.length === 0 ? (
          <div className="col-span-full text-center p-8 text-muted-foreground text-sm bg-card rounded-xl border">
            Nenhum produto encontrado com o termo informado.
          </div>
        ) : (
          filteredProducts.map((item) => (
            <Link key={item.id} href={`/product/${item.id}`} className="block">
              <Card className="h-full overflow-hidden border border-emerald-500/25 shadow-sm bg-card hover:border-emerald-500/50 hover:bg-accent/10 transition-colors">
                <CardContent className="relative flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-5 min-h-[8.5rem] sm:min-h-0">
                  <div className="flex h-24 w-full sm:h-auto sm:w-24 md:w-28 lg:w-24 items-center justify-center rounded-xl bg-accent/60 text-2xl font-bold text-primary flex-shrink-0">
                    {item.name.charAt(0)}
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-2 min-w-0">
                    <div>
                      <div className="flex items-center mb-1">
                        <Badge variant="outline" className="text-[9px] sm:text-[10px] py-0 px-1.5 h-4 border-emerald-500/40 text-emerald-600 bg-emerald-50">
                          <MapPin className="h-2.5 w-2.5 mr-0.5" /> Pronta Entrega
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-sm sm:text-base line-clamp-2 leading-snug">{item.name}</h3>
                      <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">Ref: {item.sku}</p>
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
          ))
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-4 text-xs text-muted-foreground">Carregando busca...</div>}>
      <SearchContent />
    </Suspense>
  );
}

