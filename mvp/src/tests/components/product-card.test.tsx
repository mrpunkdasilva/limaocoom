import { render, screen, fireEvent } from "@testing-library/react";
import { ProductCard } from "@/shared/components/features/product-card/product-card.component";

const mockProduct = {
  id: "p-1",
  name: "Cabo Lan Furukawa SohoPlus Cat.6",
  sku: "CABO-LAN-001",
  price: 150.5,
  imageUrl: "https://example.com/cabo.jpg",
  badge: "Novo",
  categoryName: "Rede",
};

describe("ProductCard", () => {
  it("should render product name", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
  });

  it("should render product price with currency", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(/150,50/)).toBeInTheDocument();
    expect(screen.getByText(/R\$/)).toBeInTheDocument();
  });

  it("should render product image when imageUrl is provided", () => {
    render(<ProductCard product={mockProduct} />);
    const img = screen.getByRole("img", { name: mockProduct.name });
    // next/image reescreve src para /_next/image?url=...
    const src = img.getAttribute("src") ?? "";
    expect(src).toContain(encodeURIComponent(mockProduct.imageUrl));
  });

  it("should not render image when imageUrl is missing", () => {
    const product = { ...mockProduct, imageUrl: undefined };
    render(<ProductCard product={product} />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("should render badge when provided", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText("Novo")).toBeInTheDocument();
  });

  it("should not render badge when not provided", () => {
    const product = { ...mockProduct, badge: undefined };
    render(<ProductCard product={product} />);
    expect(screen.queryByText("Novo")).not.toBeInTheDocument();
  });

  it("should render category name when provided", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText("Rede")).toBeInTheDocument();
  });

  it("should call onAddToCart when add button is clicked", () => {
    const onAddToCart = jest.fn();
    render(<ProductCard product={mockProduct} onAddToCart={onAddToCart} />);

    fireEvent.click(screen.getByRole("button", { name: /adicionar.*carrinho/i }));

    expect(onAddToCart).toHaveBeenCalledWith("p-1");
  });

  it("should not render add button when showAddButton is false", () => {
    render(<ProductCard product={mockProduct} showAddButton={false} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("should not render add button when onAddToCart is not provided", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
