import React from "react";
import { ObservabilityProvider, useObservability } from "../context.js";
import { ServiceHeader } from "../components/ServiceHeader.js";
import { MetricCard, MetricGrid } from "../components/MetricCard.js";
import { HttpStatusChart } from "../components/HttpStatusChart.js";
import { LatencyGauge } from "../components/LatencyGauge.js";
import { EndpointTable } from "../components/EndpointTable.js";
import { RuntimeMetrics } from "../components/RuntimeMetrics.js";
import { ErrorInspector } from "../components/ErrorInspector.js";
import { SloCard } from "../components/SloCard.js";
import { TraceWaterfall } from "../components/TraceWaterfall.js";
import { JobsOverview } from "../components/JobsOverview.js";
import { ObservabilityConfig, ObservabilitySnapshot } from "../types.js";
import { Activity, AlertTriangle, Clock, Zap } from "lucide-react";

type ErrorWindow = "all" | "1m" | "5m" | "15m" | "30m" | "1h" | "2h" | "24h" | "7d" | "30d";

const ERROR_WINDOW_OPTIONS: { value: ErrorWindow; label: string; shortLabel: string; key?: keyof NonNullable<ObservabilitySnapshot["windows"]> }[] = [
  { value: "all", label: "All time", shortLabel: "All-time cumulative" },
  { value: "1m", label: "1m", shortLabel: "Last 1 min", key: "last1m" },
  { value: "5m", label: "5m", shortLabel: "Last 5 min", key: "last5m" },
  { value: "15m", label: "15m", shortLabel: "Last 15 min", key: "last15m" },
  { value: "30m", label: "30m", shortLabel: "Last 30 min", key: "last30m" },
  { value: "1h", label: "1h", shortLabel: "Last 1 hour", key: "last1h" },
  { value: "2h", label: "2h", shortLabel: "Last 2 hours", key: "last2h" },
  { value: "24h", label: "24h", shortLabel: "Last 24 hours", key: "last24h" },
  { value: "7d", label: "7d", shortLabel: "Last 7 days", key: "last7d" },
  { value: "30d", label: "30d", shortLabel: "Last 30 days", key: "last30d" },
];

export interface FullBackendDashboardProps {
  config?: ObservabilityConfig;
}

function getWindowErrorStats(snapshot: ObservabilitySnapshot, window: ErrorWindow) {
  const option = ERROR_WINDOW_OPTIONS.find((opt) => opt.value === window);
  if (option?.key && snapshot.windows) {
    const win = snapshot.windows[option.key];
    return {
      errorRate: win.errorRate,
      errorCount: win.errorRequests,
      subtitle: `${option.shortLabel} (${win.totalRequests.toLocaleString()} reqs)`,
    };
  }
  return {
    errorRate: snapshot.summary.errorRate,
    errorCount: Math.round((snapshot.summary.totalRequests * snapshot.summary.errorRate) / 100),
    subtitle: "All-time cumulative",
  };
}

function DashboardContent() {
  const { snapshot, isLoading, error, refresh, isMock, themeColors } = useObservability();
  const [errorWindow, setErrorWindow] = React.useState<ErrorWindow>("all");

  if (isLoading && !snapshot) {
    return (
      <div
        role="status"
        aria-live="polite"
        style={{
          minHeight: "420px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: themeColors?.textMuted || "#94a3b8",
        }}
      >
        <div
          className="slz-spin"
          style={{
            width: "2rem",
            height: "2rem",
            borderRadius: "50%",
            border: `2px solid ${themeColors?.borderSubtle || "#1f2536"}`,
            borderTopColor: themeColors?.accent || "#38bdf8",
          }}
        />
        <p style={{ marginTop: "0.875rem", fontSize: "0.875rem" }}>Loading telemetry…</p>
      </div>
    );
  }

  if (error && !snapshot) {
    return (
      <div
        role="alert"
        className="slz-card"
        style={{
          padding: "1.5rem",
          background: themeColors?.cardBg || "#11141e",
          border: "1px solid rgba(239, 68, 68, 0.3)",
          color: themeColors?.text || "#f1f5f9",
          maxWidth: "560px",
          margin: "2rem auto",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.625rem" }}>
          <AlertTriangle size={18} color="#f87171" aria-hidden="true" />
          <h3 style={{ fontSize: "1rem", fontWeight: 600, margin: 0 }}>Telemetry endpoint offline</h3>
        </div>
        <p style={{ fontSize: "0.875rem", lineHeight: 1.5, color: themeColors?.textMuted || "#94a3b8", marginTop: 0 }}>
          Could not reach the backend telemetry endpoint. Confirm your Express or NestJS app is running with{" "}
          <code style={{ fontFamily: "var(--slz-font-mono)", color: themeColors?.text || "#f1f5f9" }}>@stacklenzz/server</code>.
        </p>
        <pre
          style={{
            fontSize: "0.75rem",
            fontFamily: "var(--slz-font-mono)",
            background: themeColors?.surfaceSubtle || "#161b28",
            border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
            padding: "0.75rem",
            borderRadius: "var(--slz-radius-md, 0.5rem)",
            color: "#fca5a5",
            overflowX: "auto",
            margin: "0.75rem 0 1rem",
          }}
        >
          {error.message}
        </pre>
        <button
          type="button"
          onClick={refresh}
          className="slz-interactive slz-btn-ghost"
          style={{
            padding: "0.45rem 0.9rem",
            borderRadius: "var(--slz-radius-md, 0.5rem)",
            background: "rgba(239, 68, 68, 0.12)",
            border: "1px solid rgba(239, 68, 68, 0.35)",
            color: "#f87171",
            cursor: "pointer",
            fontSize: "0.8125rem",
            fontWeight: 600,
          }}
        >
          Retry connection
        </button>
      </div>
    );
  }

  const s = snapshot!;
  const { errorRate: currentErrorRate, errorCount, subtitle: windowSubtitle } = getWindowErrorStats(s, errorWindow);

  return (
    <div
      style={{
        padding: "0 1.25rem 2rem",
        background: "transparent",
        color: themeColors?.text || "#f1f5f9",
        margin: "0 auto",
        width: "100%",
        maxWidth: "1536px",
      }}
    >
      <ServiceHeader
        snapshot={s}
        onRefresh={refresh}
        isRefreshing={isLoading}
        isMock={isMock}
        activeErrorRate={currentErrorRate}
      />

      {s.slo && <SloCard slo={s.slo} summary={s.summary} />}

      <MetricGrid>
        <MetricCard
          title="Total requests"
          value={s.summary.totalRequests.toLocaleString()}
          subtitle={`${s.summary.activeRequests} active in-flight`}
          icon={<Activity size={16} aria-hidden="true" />}
        />
        <MetricCard
          title="Error rate"
          value={`${currentErrorRate}%`}
          subtitle={`${errorCount.toLocaleString()} errors · ${windowSubtitle}`}
          icon={<AlertTriangle size={16} color={currentErrorRate > 1 ? "#f87171" : "#34d399"} aria-hidden="true" />}
          rightElement={
            <select
              className="slz-select"
              aria-label="Error rate time window"
              value={errorWindow}
              onChange={(e) => setErrorWindow(e.target.value as ErrorWindow)}
              style={{
                background: themeColors?.surfaceSubtle || "#161b28",
                border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
                borderRadius: "var(--slz-radius-sm, 0.375rem)",
                color: themeColors?.text || "#f1f5f9",
                fontSize: "0.75rem",
                padding: "0.25rem 0.5rem",
                cursor: "pointer",
              }}
            >
              {ERROR_WINDOW_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          }
        />
        <MetricCard
          title="P95 latency"
          value={`${s.summary.p95LatencyMs} ms`}
          subtitle={`P50 ${s.summary.p50LatencyMs} ms · P99 ${s.summary.p99LatencyMs} ms`}
          icon={<Clock size={16} aria-hidden="true" />}
        />
        <MetricCard
          title="Process CPU"
          value={`${s.runtime.cpuPercent}%`}
          subtitle={`RSS ${s.runtime.memoryRssMb} MB · Heap ${s.runtime.heapUsedMb} MB`}
          icon={<Zap size={16} aria-hidden="true" />}
        />
      </MetricGrid>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
          gap: "1rem",
          marginBottom: "1.25rem",
          width: "100%",
          maxWidth: "100%",
        }}
      >
        <HttpStatusChart breakdown={s.http.statusBreakdown} />
        <LatencyGauge
          p50={s.summary.p50LatencyMs}
          p95={s.summary.p95LatencyMs}
          p99={s.summary.p99LatencyMs}
          avg={s.summary.avgLatencyMs}
        />
      </div>

      <RuntimeMetrics
        cpuPercent={s.runtime.cpuPercent}
        memoryRssMb={s.runtime.memoryRssMb}
        heapUsedMb={s.runtime.heapUsedMb}
        heapTotalMb={s.runtime.heapTotalMb}
        eventLoopLagMs={s.runtime.eventLoopLagMs}
        nodeVersion={s.runtime.nodeVersion}
      />

      <EndpointTable endpoints={s.http.topEndpoints} />

      <JobsOverview jobs={s.jobs} />

      <TraceWaterfall traces={s.traces} />

      <ErrorInspector
        errors={s.recentErrors}
        globalBreadcrumbs={s.breadcrumbs}
        timeWindow={errorWindow}
      />
    </div>
  );
}

export function FullBackendDashboard({ config }: FullBackendDashboardProps) {
  return (
    <ObservabilityProvider config={config}>
      <DashboardContent />
    </ObservabilityProvider>
  );
}
