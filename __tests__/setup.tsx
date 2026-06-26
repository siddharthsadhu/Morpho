import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// Mock next/navigation
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    refresh: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
  redirect: vi.fn(),
}));

// Mock next/image — destructure Next.js‑specific props to avoid DOM warnings
vi.mock("next/image", () => ({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  default: ({ src, alt, priority, fill, sizes, quality, ...props }: Record<string, unknown>) => {
    const NextImage = "img" as any;
    return <NextImage src={src as string} alt={alt as string} {...(props as any)} />;
  },
}));

// Mock next/link
vi.mock("next/link", () => ({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) => {
    const Link = "a" as any;
    return (
      <Link href={href} {...(props as any)}>
        {children}
      </Link>
    );
  },
}));

// Mock next-themes
vi.mock("next-themes", () => ({
  useTheme: () => ({
    theme: "light",
    setTheme: vi.fn(),
    resolvedTheme: "light",
    themes: ["light", "dark"],
  }),
  ThemeProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

// Mock motion/react — simplified, no actual import
vi.mock("motion/react", () => {
  function createMotionTag(_tag: string) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return ({ children, ...props }: { children?: React.ReactNode; [key: string]: unknown }) => {
      const Tag = _tag as any;
      // Filter out motion-specific props to avoid React warnings
      const filtered: Record<string, unknown> = {};
      for (const [key, val] of Object.entries(props)) {
        if (!key.startsWith("while") && !key.startsWith("animate") && !key.startsWith("initial") && !key.startsWith("exit") && !key.startsWith("transition") && !key.startsWith("layout") && key !== "variants" && key !== "onAnimationStart" && key !== "onAnimationComplete") {
          filtered[key] = val;
        }
      }
      return <Tag {...(filtered as any)}>{children}</Tag>;
    };
  }
  return {
    motion: {
      div: createMotionTag("div"),
      span: createMotionTag("span"),
      button: createMotionTag("button"),
      svg: createMotionTag("svg"),
      path: createMotionTag("path"),
      circle: createMotionTag("circle"),
    },
    AnimatePresence: ({ children }: { children?: React.ReactNode }) => <>{children}</>,
    useMotionValue: () => ({ get: () => 0, set: vi.fn() }),
    useSpring: (val: unknown) => val,
    useScroll: () => ({ scrollY: { get: () => 0 }, scrollYProgress: { get: () => 0 } }),
    useTransform: () => 0,
    useInView: () => true,
  };
});

// Mock lucide-react
vi.mock("lucide-react", async () => {
  const actual = await vi.importActual("lucide-react");
  return {
    ...actual,
  };
});

// Mock fetch globally for API calls in tests (NotificationCenter, etc.)
globalThis.fetch = vi.fn().mockImplementation(async (url: string) => {
  if (url.includes("/api/notifications")) {
    return {
      ok: true,
      json: async () => ({
        success: true,
        data: [],
        unreadCount: 0,
      }),
    };
  }
  return {
    ok: true,
    json: async () => ({ success: true }),
  };
}) as unknown as typeof globalThis.fetch;

// Mock IntersectionObserver
class MockIntersectionObserver {
  constructor(
    private callback: IntersectionObserverCallback,
    private options?: IntersectionObserverInit,
  ) {}
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
  readonly root: Element | Document | null = null;
  readonly rootMargin: string = "0px";
  readonly thresholds: ReadonlyArray<number> = [0];
}
Object.defineProperty(globalThis, "IntersectionObserver", {
  value: MockIntersectionObserver,
  writable: true,
  configurable: true,
});

// Mock window.crypto.randomUUID
if (!globalThis.crypto?.randomUUID) {
  Object.defineProperty(globalThis, "crypto", {
    value: {
      randomUUID: () => `${Math.random().toString(36).substring(2, 15)}`,
    },
    writable: true,
  });
}

// Polyfill for ResizeObserver
class MockResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
Object.defineProperty(globalThis, "ResizeObserver", {
  value: MockResizeObserver,
  writable: true,
  configurable: true,
});

// Polyfill scrollIntoView for cmdk and other libraries
Element.prototype.scrollIntoView = 
  (() => {}) as unknown as typeof Element.prototype.scrollIntoView;

