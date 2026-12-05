import { render, screen } from "@testing-library/react";
import { PriceDisplay } from "@/shared/components/features/price-display/price-display.component";

describe("PriceDisplay", () => {
  it("should render price formatted in pt-BR", () => {
    render(<PriceDisplay price={150.5} />);
    expect(screen.getByText(/150,50/)).toBeInTheDocument();
  });

  it("should render with R$ prefix by default", () => {
    render(<PriceDisplay price={100} />);
    expect(screen.getByText(/R\$/)).toBeInTheDocument();
  });

  it("should hide currency when showCurrency is false", () => {
    render(<PriceDisplay price={100} showCurrency={false} />);
    expect(screen.queryByText(/R\$/)).not.toBeInTheDocument();
    expect(screen.getByText("100,00")).toBeInTheDocument();
  });

  it("should format price with two decimal places", () => {
    render(<PriceDisplay price={10} />);
    // "R$" e o valor podem virar text nodes separados — usa matcher flexível
    expect(screen.getByText(/10,00/)).toBeInTheDocument();
  });

  it("should render large numbers correctly", () => {
    render(<PriceDisplay price={1234567.89} />);
    expect(screen.getByText(/1\.234\.567,89/)).toBeInTheDocument();
  });

  it("should apply sm size class", () => {
    const { container } = render(<PriceDisplay price={100} size="sm" />);
    expect(container.querySelector(".text-sm")).toBeInTheDocument();
  });

  it("should apply lg size class", () => {
    const { container } = render(<PriceDisplay price={100} size="lg" />);
    expect(container.querySelector(".text-lg")).toBeInTheDocument();
  });
});
