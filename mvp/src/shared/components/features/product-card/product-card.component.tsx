import { cn } from "@/core/utils"
import { Card, CardContent, CardFooter } from "@/shared/components/ui/card"
import { Badge } from "@/shared/components/ui/badge"
import { Button } from "@/shared/components/ui/button"
import { Text } from "@/shared/components/ui/text"
import { Stack } from "@/shared/components/ui/stack"
import { PriceDisplay } from "../price-display/price-display.component"
import Image from "next/image"

interface ProductCardProps {
  product: {
    id: string
    name: string
    sku: string
    price: number
    imageUrl?: string
    badge?: string
    categoryName?: string
  }
  onAddToCart?: (productId: string) => void
  showAddButton?: boolean
  className?: string
}

function ProductCard({
  product,
  onAddToCart,
  showAddButton = true,
  className,
}: ProductCardProps) {
  const handleAddToCart = () => {
    onAddToCart?.(product.id)
  }

  return (
    <Card
      size="sm"
      className={cn("group transition-shadow hover:shadow-md", className)}
    >
      {product.imageUrl && (
        <Image
          src={product.imageUrl}
          alt={product.name}
          className="aspect-square w-full object-cover"
          width={200}
          height={200}
          loading="lazy"
        />
      )}

      <CardContent>
        <Stack gap={1}>
          <div className="flex items-start justify-between gap-2">
            <h3
              className={cn(
                "text-sm font-medium text-foreground line-clamp-2 leading-tight"
              )}
            >
              {product.name}
            </h3>

            {product.badge && (
              <Badge variant="secondary" className="shrink-0">
                {product.badge}
              </Badge>
            )}
          </div>

          {product.categoryName && (
            <Text variant="caption">{product.categoryName}</Text>
          )}

          <PriceDisplay price={product.price} size="md" />
        </Stack>
      </CardContent>

      {showAddButton && onAddToCart && (
        <CardFooter>
          <Button
            variant="outline"
            size="sm"
            onClick={handleAddToCart}
            className="w-full"
            aria-label={`Adicionar ${product.name} ao carrinho`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
            Adicionar
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}

export { ProductCard }
export type { ProductCardProps }
