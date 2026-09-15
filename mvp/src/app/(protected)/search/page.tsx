"use client";

import { useProducts } from "@/shared/hooks/use-products";
import { useCartStore } from "@/infrastructure/store/cart";
import { Input } from "@/shared/components/ui/input";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { Flex } from "@/shared/components/ui/flex";
import { Grid } from "@/shared/components/ui/grid";
import { Box } from "@/shared/components/ui/box";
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

  const { products: filteredProducts, isLoading } = useProducts({
    query: query || undefined,
    category: selectedCategory && selectedCategory !== "Todos" ? selectedCategory : undefined,
  });

  const categories = ["Todos", "Fibra Óptica", "Cabos", "A/V", "Redes/AP"];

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
    <Flex direction="column" className="p-4 sm:p-6 pb-28 gap-8">
      {/* Search Input Bar */}
      <Box className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar produto, categoria, SKU..."
          className="pl-9 h-11 bg-card border-muted shadow-none rounded-xl"
          autoFocus
        />
      </Box>

      {/* Category Pills */}
      <Flex gap={2} className="overflow-x-auto pb-1 scrollbar-none">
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
      </Flex>

      {/* Results Header */}
      <Flex justify="between" align="center" className="px-1">
        <span className="text-xs font-semibold text-muted-foreground">
          {isLoading ? "Buscando..." : `${filteredProducts.length} produto(s) encontrado(s)`}
        </span>
      </Flex>

      {/* Products List */}
      <Grid columns={1} gap={3} className="sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
        {isLoading ? (
          <Box className="col-span-full text-center p-8 text-muted-foreground text-sm bg-card rounded-xl border">
            Carregando produtos...
          </Box>
        ) : filteredProducts.length === 0 ? (
          <Box className="col-span-full text-center p-8 text-muted-foreground text-sm bg-card rounded-xl border">
            Nenhum produto encontrado com o termo informado.
          </Box>
        ) : (
          filteredProducts.map((item) => (
            <Link key={item.id} href={`/product/${item.id}`} className="block">
              <Card className="h-full overflow-hidden border border-emerald-500/25 shadow-sm bg-card hover:border-emerald-500/50 hover:bg-accent/10 transition-colors">
                <CardContent className="relative flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-5 min-h-[8.5rem] sm:min-h-0">
                  <Flex align="center" justify="center" className="flex h-24 w-full sm:h-auto sm:w-24 md:w-28 lg:w-24 rounded-xl bg-accent/60 text-2xl font-bold text-primary flex-shrink-0">
                    {item.name.charAt(0)}
                  </Flex>
                  <Flex direction="column" justify="between" gap={2} className="flex-1 min-w-0">
                    <Box>
                      <Flex align="center" className="mb-1">
                        <Badge variant="outline" className="text-[9px] sm:text-[10px] py-0 px-1.5 h-4 border-emerald-500/40 text-emerald-600 bg-emerald-50">
                          <MapPin className="h-2.5 w-2.5 mr-0.5" /> Pronta Entrega
                        </Badge>
                      </Flex>
                      <h3 className="font-semibold text-sm sm:text-base line-clamp-2 leading-snug">{item.name}</h3>
                      <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">Ref: {item.sku}</p>
                    </Box>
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
          ))
        )}
      </Grid>
    </Flex>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<Box className="p-4 text-xs text-muted-foreground">Carregando busca...</Box>}>
      <SearchContent />
    </Suspense>
  );
}
