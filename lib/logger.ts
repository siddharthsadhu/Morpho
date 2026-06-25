type LogLevel = "info" | "warn" | "error" | "perf";

const PREFIX = {
  info: "[INFO]",
  warn: "[WARN]",
  error: "[ERROR]",
  perf: "[PERF]",
};

export const logger = {
  info: (message: string, data?: unknown) => {
    console.log(`${PREFIX.info} ${message}`, data ?? "");
  },

  warn: (message: string, data?: unknown) => {
    console.warn(`${PREFIX.warn} ${message}`, data ?? "");
  },

  error: (message: string, error?: Error | unknown) => {
    console.error(`${PREFIX.error} ${message}`, error ?? "");
  },

  perf: (name: string, durationMs: number) => {
    console.log(`${PREFIX.perf} ${name}: ${durationMs}ms`);
  },
};
