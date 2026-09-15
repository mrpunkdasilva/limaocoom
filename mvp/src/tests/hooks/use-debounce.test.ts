import { renderHook, act } from "@testing-library/react";
import { useDebounce } from "@/shared/hooks/use-debounce";

describe("useDebounce", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("should return initial value immediately", () => {
    const { result } = renderHook(() => useDebounce("hello", 500));
    expect(result.current).toBe("hello");
  });

  it("should not update debounced value before delay", () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: "hello", delay: 500 } }
    );

    rerender({ value: "world", delay: 500 });

    expect(result.current).toBe("hello");

    act(() => {
      jest.advanceTimersByTime(300);
    });

    expect(result.current).toBe("hello");
  });

  it("should update debounced value after delay", () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: "hello", delay: 500 } }
    );

    rerender({ value: "world", delay: 500 });

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(result.current).toBe("world");
  });

  it("should use default delay of 500ms", () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value),
      { initialProps: { value: "hello" } }
    );

    rerender({ value: "world" });

    act(() => {
      jest.advanceTimersByTime(499);
    });
    expect(result.current).toBe("hello");

    act(() => {
      jest.advanceTimersByTime(1);
    });
    expect(result.current).toBe("world");
  });

  it("should reset timer on rapid value changes", () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: "a", delay: 500 } }
    );

    act(() => {
      jest.advanceTimersByTime(300);
    });
    rerender({ value: "b", delay: 500 });

    act(() => {
      jest.advanceTimersByTime(300);
    });
    rerender({ value: "c", delay: 500 });

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(result.current).toBe("c");
  });
});
