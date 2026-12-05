import { buildWhatsAppUrl, isNativeBridgeAvailable, openWhatsApp } from "@/core/utils/whatsapp";

describe("whatsapp utils", () => {
  const originalOpen = window.open;

  afterEach(() => {
    window.open = originalOpen;
    delete (window as Window & { limaoBridge?: unknown }).limaoBridge;
  });

  it("should build wa.me url with encoded message", () => {
    const url = buildWhatsAppUrl("551132293799", "Olá orçamento\nTotal");
    expect(url).toBe(
      `https://wa.me/551132293799?text=${encodeURIComponent("Olá orçamento\nTotal")}`,
    );
  });

  it("should strip non-digits from phone", () => {
    const url = buildWhatsAppUrl("+55 (11) 99999-0000", "oi");
    expect(url).toContain("5511999990000");
  });

  it("should fallback to window.open when bridge is absent", () => {
    const openSpy = jest.fn();
    window.open = openSpy as unknown as typeof window.open;

    openWhatsApp("551132293799", "teste");

    expect(openSpy).toHaveBeenCalledTimes(1);
    expect(String(openSpy.mock.calls[0][0])).toContain("wa.me/551132293799");
  });

  it("should use native bridge when available and not open browser", () => {
    const openSpy = jest.fn();
    window.open = openSpy as unknown as typeof window.open;
    const send = jest.fn().mockReturnValue(true);
    (window as Window & { limaoBridge?: { send: unknown } }).limaoBridge = { send };

    openWhatsApp("551132293799", "pelobridge");

    expect(send).toHaveBeenCalledWith({
      type: "OPEN_WHATSAPP",
      payload: { phone: "551132293799", message: "pelobridge" },
    });
    expect(openSpy).not.toHaveBeenCalled();
    expect(isNativeBridgeAvailable()).toBe(true);
  });

  it("should fallback to window.open if bridge send returns false", () => {
    const openSpy = jest.fn();
    window.open = openSpy as unknown as typeof window.open;
    const send = jest.fn().mockReturnValue(false);
    (window as Window & { limaoBridge?: { send: unknown } }).limaoBridge = { send };

    openWhatsApp("551132293799", "falhou");

    expect(send).toHaveBeenCalled();
    expect(openSpy).toHaveBeenCalledTimes(1);
  });
});
