import { render, screen, fireEvent } from "@testing-library/react";
import { QuantitySelector } from "@/shared/components/features/quantity-selector/quantity-selector.component";

describe("QuantitySelector", () => {
  it("should render current value", () => {
    render(<QuantitySelector value={3} onChange={jest.fn()} />);
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("should call onChange with incremented value", () => {
    const onChange = jest.fn();
    render(<QuantitySelector value={2} onChange={onChange} />);

    fireEvent.click(screen.getByRole("button", { name: /aumentar quantidade/i }));

    expect(onChange).toHaveBeenCalledWith(3);
  });

  it("should call onChange with decremented value", () => {
    const onChange = jest.fn();
    render(<QuantitySelector value={3} onChange={onChange} />);

    fireEvent.click(screen.getByRole("button", { name: /diminuir quantidade/i }));

    expect(onChange).toHaveBeenCalledWith(2);
  });

  it("should not decrement below min value", () => {
    const onChange = jest.fn();
    render(<QuantitySelector value={1} onChange={onChange} min={1} />);

    fireEvent.click(screen.getByRole("button", { name: /diminuir quantidade/i }));

    expect(onChange).not.toHaveBeenCalled();
  });

  it("should not increment above max value", () => {
    const onChange = jest.fn();
    render(<QuantitySelector value={99} onChange={onChange} max={99} />);

    fireEvent.click(screen.getByRole("button", { name: /aumentar quantidade/i }));

    expect(onChange).not.toHaveBeenCalled();
  });

  it("should disable decrement button when value equals min", () => {
    render(<QuantitySelector value={1} onChange={jest.fn()} min={1} />);
    expect(screen.getByRole("button", { name: /diminuir quantidade/i })).toBeDisabled();
  });

  it("should disable increment button when value equals max", () => {
    render(<QuantitySelector value={99} onChange={jest.fn()} max={99} />);
    expect(screen.getByRole("button", { name: /aumentar quantidade/i })).toBeDisabled();
  });

  it("should respect custom min value", () => {
    const onChange = jest.fn();
    render(<QuantitySelector value={2} onChange={onChange} min={2} />);

    fireEvent.click(screen.getByRole("button", { name: /diminuir quantidade/i }));

    expect(onChange).not.toHaveBeenCalled();
  });

  it("should respect custom max value", () => {
    const onChange = jest.fn();
    render(<QuantitySelector value={5} onChange={onChange} max={5} />);

    fireEvent.click(screen.getByRole("button", { name: /aumentar quantidade/i }));

    expect(onChange).not.toHaveBeenCalled();
  });

  it("should disable all buttons when disabled prop is true", () => {
    render(<QuantitySelector value={5} onChange={jest.fn()} disabled />);
    expect(screen.getByRole("button", { name: /diminuir quantidade/i })).toBeDisabled();
    expect(screen.getByRole("button", { name: /aumentar quantidade/i })).toBeDisabled();
  });
});
