import { timingSafeEqual } from "node:crypto";
import { Controller, Get, Delete, Param, Req, Res, Inject, Optional } from "@nestjs/common";
import { register } from "../core/metrics.js";
import { logger as defaultLogger, getCrashLogAdaptor, getRecentErrors } from "../core/logger.js";
import { getObservabilitySnapshot } from "../core/snapshot.js";
import { OBSERVABILITY_OPTIONS } from "./interfaces.js";
import type { NestObservabilityOptions } from "./interfaces.js";
import type { Logger } from "winston";

interface HttpRequestLike {
  headers?: { authorization?: string | string[] };
}

interface HttpResponseLike {
  setHeader(name: string, value: string): void;
  status(code: number): { json?: (body: unknown) => void; end: (body?: string) => void };
  json?: (body: unknown) => void;
  end: (body?: string) => void;
}

interface ControllerOptions extends NestObservabilityOptions {
  corsOrigin?: string;
  authToken?: string;
}

@Controller()
export class ObservabilityController {
  private readonly loggerInstance: Logger;

  constructor(
    @Optional()
    @Inject(OBSERVABILITY_OPTIONS)
    private readonly options: ControllerOptions = {}
  ) {
    this.loggerInstance = options.customLogger || defaultLogger;
  }

  private applyJsonAndCorsHeaders(res: HttpResponseLike): void {
    res.setHeader("Content-Type", "application/json");
    if (this.options.corsOrigin) {
      res.setHeader("Access-Control-Allow-Origin", this.options.corsOrigin);
      res.setHeader("Access-Control-Allow-Methods", "GET, DELETE, OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    }
  }

  private isAuthorized(req?: HttpRequestLike): boolean {
    const expectedToken = this.options.authToken;
    if (!expectedToken) return true;
    const rawHeader = req?.headers?.authorization;
    const header = Array.isArray(rawHeader) ? rawHeader[0] : rawHeader;
    if (!header || !header.startsWith("Bearer ")) return false;
    const provided = Buffer.from(header.slice("Bearer ".length));
    const expected = Buffer.from(expectedToken);
    if (provided.length !== expected.length) return false;
    return timingSafeEqual(provided, expected);
  }

  private sendJson(res: HttpResponseLike, payload: unknown): void {
    if (typeof res.json === "function") {
      res.json(payload);
    } else {
      res.end(JSON.stringify(payload));
    }
  }

  @Get("metrics")
  async getMetrics(@Req() req: HttpRequestLike, @Res() res: HttpResponseLike): Promise<void> {
    if (!this.isAuthorized(req)) {
      res.status(401).end(JSON.stringify({ error: "Unauthorized" }));
      return;
    }

    try {
      res.setHeader("Content-Type", register.contentType);
      const metricsData = await register.metrics();
      res.end(metricsData);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      this.loggerInstance.error("Error generating metrics:", { error: errorMessage });
      res.status(500).end("Internal server error");
    }
  }

  @Get("api/observability/stats")
  async getStats(@Req() req: HttpRequestLike, @Res() res: HttpResponseLike): Promise<void> {
    this.applyJsonAndCorsHeaders(res);
    if (!this.isAuthorized(req)) {
      res.status(401).end(JSON.stringify({ error: "Unauthorized" }));
      return;
    }

    try {
      const snapshot = await getObservabilitySnapshot(this.options);
      this.sendJson(res, snapshot);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      this.loggerInstance.error("Error generating stats snapshot:", { error: errorMessage });
      res.status(500).end(JSON.stringify({ error: "Internal server error" }));
    }
  }

  @Get("api/observability/crash-logs")
  async getCrashLogs(@Req() req: HttpRequestLike, @Res() res: HttpResponseLike): Promise<void> {
    this.applyJsonAndCorsHeaders(res);
    if (!this.isAuthorized(req)) {
      res.status(401).end(JSON.stringify({ error: "Unauthorized" }));
      return;
    }

    try {
      const adaptor = getCrashLogAdaptor();
      if (adaptor && typeof adaptor.list === "function") {
        const logs = await adaptor.list();
        this.sendJson(res, { crashLogs: logs || [] });
        return;
      }

      const fallback = getRecentErrors().filter((e) => !e.statusCode || e.statusCode >= 500);
      this.sendJson(res, { crashLogs: fallback });
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      this.loggerInstance.error("Error retrieving crash logs:", { error: errorMessage });
      res.status(500).end(JSON.stringify({ error: "Internal server error" }));
    }
  }

  @Delete("api/observability/crash-logs/:id")
  async deleteCrashLog(@Param("id") id: string, @Req() req: HttpRequestLike, @Res() res: HttpResponseLike): Promise<void> {
    this.applyJsonAndCorsHeaders(res);
    if (!this.isAuthorized(req)) {
      res.status(401).end(JSON.stringify({ error: "Unauthorized" }));
      return;
    }

    try {
      const adaptor = getCrashLogAdaptor();
      if (adaptor && typeof adaptor.delete === "function") {
        await adaptor.delete(id);
        this.sendJson(res, { success: true, id });
        return;
      }

      res.status(501).end(
        JSON.stringify({
          error: "Deletion is not supported because the configured database adaptor does not implement delete(id)",
        })
      );
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      this.loggerInstance.error("Error deleting crash log:", { error: errorMessage });
      res.status(500).end(JSON.stringify({ error: "Internal server error" }));
    }
  }

  @Delete("api/observability/crash-logs")
  async clearAllCrashLogs(@Req() req: HttpRequestLike, @Res() res: HttpResponseLike): Promise<void> {
    this.applyJsonAndCorsHeaders(res);
    if (!this.isAuthorized(req)) {
      res.status(401).end(JSON.stringify({ error: "Unauthorized" }));
      return;
    }

    try {
      const adaptor = getCrashLogAdaptor();
      if (adaptor && typeof adaptor.clearAll === "function") {
        await adaptor.clearAll();
        this.sendJson(res, { success: true, cleared: true });
        return;
      }

      res.status(501).end(
        JSON.stringify({
          error: "Clearing all logs is not supported because the configured database adaptor does not implement clearAll()",
        })
      );
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      this.loggerInstance.error("Error clearing crash logs:", { error: errorMessage });
      res.status(500).end(JSON.stringify({ error: "Internal server error" }));
    }
  }
}
