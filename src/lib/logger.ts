export function logInfo(event: string, meta: Record<string, unknown> = {}) {
  console.log(
    JSON.stringify({
      level: "info",
      service: "nextjs-blog",
      event,
      timestamp: new Date().toISOString(),
      ...meta,
    })
  );
}

export function logError(event: string, error: unknown, meta: Record<string, unknown> = {}) {
  console.error(
    JSON.stringify({
      level: "error",
      service: "nextjs-blog",
      event,
      error: error instanceof Error ? error.message : String(error),
      timestamp: new Date().toISOString(),
      ...meta,
    })
  );
}
