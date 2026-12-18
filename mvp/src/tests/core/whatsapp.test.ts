import { buildWhatsAppUrl, openWhatsApp } from "@/core/utils/whatsapp";

describe("whatsapp utils", () => {
  const originalOpen = window.open;

  afterEach(() => {
    window.open = originalOpen;
  });

  it("should build wa.me url with encoded message", () => {
    // Arrange
    const phone = "551132293799";
    const message = "Olá orçamento\nTotal";

    // Act
    const url = buildWhatsAppUrl(phone, message);

    // Assert
    expect(url).toBe(
      `https://wa.me/551132293799?text=${encodeURIComponent(message)}`,
    );
  });

  it("should strip non-digits from phone", () => {
    // Arrange & Act
    const url = buildWhatsAppUrl("+55 (11) 99999-0000", "oi");

    // Assert
    expect(url).toContain("5511999990000");
  });

  it("should open wa.me url in a new tab", () => {
    // Arrange
    const openSpy = jest.fn();
    window.open = openSpy as unknown as typeof window.open;

    // Act
    openWhatsApp("551132293799", "teste");

    // Assert
    expect(openSpy).toHaveBeenCalledTimes(1);
    expect(String(openSpy.mock.calls[0][0])).toContain("wa.me/551132293799");
  });
});
