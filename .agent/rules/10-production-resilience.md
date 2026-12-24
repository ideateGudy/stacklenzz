# 10 - Production Resilience & Observability

- **Fail fast at startup**: Validate required environment variables (`process.env` / `os.environ`) at boot with a schema (`zod` / Pydantic); crash immediately with a clear message if missing, never mid-request.
- **Validate every trust boundary**: Parse all HTTP inputs, webhooks, deep links, IPC messages, and persisted storage (`chrome.storage`, `localStorage`) before use.
- **Explicit timeouts & bounded retries**: Every network/DB call must set an explicit timeout (`AbortSignal.timeout(ms)` / `timeout=`). Retry *only* idempotent operations with bounded exponential backoff + jitter.
- **Prevent race conditions**: Cancel stale in-flight fetches (`AbortController`) on rapid UI filter/route changes, disable/guard mutation buttons against double-submit, and use DB transactions/locks for balance or inventory updates.
- **Structured observability (no PII leaks)**: Use structured logging with correlation/request IDs—never `console.log`/`print()` in production, and never log secrets, tokens, or raw PII.
- **Global error boundaries**: Wire top-level error handling everywhere (React `ErrorBoundary`, unhandled-rejection handlers, FastAPI/Express error middleware, Flutter `ErrorWidget.builder`).
- **Graceful lifecycle & cleanup**: Clean up all listeners, timers, WebSockets, and animation contexts on unmount; handle `SIGTERM` on servers by draining in-flight requests and closing DB/cache pools.
