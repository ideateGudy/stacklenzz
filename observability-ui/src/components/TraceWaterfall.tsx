import React, { useState } from "react";
import { GitCommit, Layers, ChevronRight, ChevronDown, CheckCircle, XCircle } from "lucide-react";
import { useObservability } from "../context.js";
import { TraceRecord } from "../types.js";

export interface TraceWaterfallProps {
  traces?: TraceRecord[];
}

export function TraceWaterfall({ traces = [] }: TraceWaterfallProps) {
  const { themeColors } = useObservability();
  const [selectedTraceId, setSelectedTraceId] = useState<string | null>(() => traces[0]?.traceId || null);
  const [expandedSpanId, setExpandedSpanId] = useState<string | null>(null);
  const [showInfo, setShowInfo] = useState(false);

  if (!traces || traces.length === 0) {
    return (
      <div
        className="slz-card"
        style={{
          padding: "2rem 1.25rem",
          textAlign: "center",
          background: themeColors?.cardBg || "#11141e",
          border: `1px solid ${themeColors?.cardBorder || "#1f2536"}`,
          color: themeColors?.textMuted || "#94a3b8",
          marginTop: "1.25rem",
          marginBottom: "1.25rem",
        }}
      >
        <Layers size={24} aria-hidden="true" style={{ margin: "0 auto 0.625rem", opacity: 0.6 }} />
        <h4 style={{ margin: 0, fontSize: "0.9375rem", fontWeight: 600, color: themeColors?.text || "#f1f5f9" }}>
          No traces sampled yet
        </h4>
        <p style={{ margin: "0.25rem 0 0", fontSize: "0.8125rem" }}>
          Distributed trace spans will appear here as requests hit your endpoints.
        </p>
      </div>
    );
  }

  const activeTrace = traces.find((t) => t.traceId === selectedTraceId) || traces[0];
  const maxDuration = Math.max(...activeTrace.spans.map((s) => s.durationMs), activeTrace.durationMs, 1);

  return (
    <div
      className="slz-card"
      style={{
        background: themeColors?.cardBg || "#11141e",
        border: `1px solid ${themeColors?.cardBorder || "#1f2536"}`,
        borderRadius: "var(--slz-radius-lg, 0.75rem)",
        padding: "1.25rem",
        marginTop: "1.25rem",
        marginBottom: "1.25rem",
        width: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.75rem",
          marginBottom: "1rem",
          paddingBottom: "0.75rem",
          borderBottom: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
          <div
            style={{
              width: "2rem",
              height: "2rem",
              borderRadius: "var(--slz-radius-md, 0.5rem)",
              background: themeColors?.surfaceSubtle || "#161b28",
              border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
              color: themeColors?.accent || "#38bdf8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <GitCommit size={16} aria-hidden="true" />
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
              <h3 style={{ margin: 0, fontSize: "0.9375rem", fontWeight: 600, color: themeColors?.text || "#f1f5f9" }}>
                Distributed trace waterfall
              </h3>
              <button
                type="button"
                className="slz-interactive slz-btn-ghost"
                aria-expanded={showInfo}
                onClick={() => setShowInfo(!showInfo)}
                style={{
                  background: "transparent",
                  border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
                  color: themeColors?.textMuted || "#94a3b8",
                  borderRadius: "var(--slz-radius-sm, 0.375rem)",
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  padding: "0.1rem 0.45rem",
                  cursor: "pointer",
                }}
              >
                {showInfo ? "Hide info" : "About trace IDs"}
              </button>
            </div>
            <p style={{ margin: 0, fontSize: "0.75rem", color: themeColors?.textMuted || "#94a3b8" }}>
              Sampled spans for controllers, handlers, middleware, and database calls
            </p>
          </div>
        </div>

        <div style={{ position: "relative", display: "inline-block", maxWidth: "100%" }}>
          <select
            className="slz-select"
            aria-label="Select sampled trace"
            value={activeTrace.traceId}
            onChange={(e) => setSelectedTraceId(e.target.value)}
            style={{
              appearance: "none",
              WebkitAppearance: "none",
              MozAppearance: "none",
              background: themeColors?.surfaceSubtle || "#161b28",
              border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
              color: themeColors?.text || "#f1f5f9",
              borderRadius: "var(--slz-radius-md, 0.5rem)",
              padding: "0.4rem 2rem 0.4rem 0.75rem",
              fontSize: "0.8125rem",
              fontWeight: 500,
              cursor: "pointer",
              maxWidth: "100%",
            }}
          >
            {traces.map((t) => (
              <option
                key={t.traceId}
                value={t.traceId}
                style={{
                  background: themeColors?.cardBg || "#11141e",
                  color: themeColors?.text || "#f1f5f9",
                }}
              >
                {t.method || "REQ"} {t.route || t.rootSpanName} · {t.durationMs < 1 ? t.durationMs.toFixed(2) : t.durationMs}ms ({t.statusCode || 200})
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            aria-hidden="true"
            style={{
              position: "absolute",
              right: "0.625rem",
              top: "50%",
              transform: "translateY(-50%)",
              pointerEvents: "none",
              color: themeColors?.textMuted || "#94a3b8",
            }}
          />
        </div>
      </div>

      {showInfo && (
        <div
          style={{
            padding: "0.75rem 1rem",
            borderRadius: "var(--slz-radius-md, 0.5rem)",
            background: themeColors?.surfaceSubtle || "#161b28",
            border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
            color: themeColors?.textMuted || "#94a3b8",
            fontSize: "0.8125rem",
            lineHeight: 1.5,
            marginBottom: "1rem",
          }}
        >
          <strong style={{ color: themeColors?.text || "#f1f5f9" }}>Trace IDs</strong> link all spans, queries, and logs from a single HTTP request (current:{" "}
          <code style={{ fontFamily: "var(--slz-font-mono)", color: themeColors?.text || "#f1f5f9" }}>{activeTrace.traceId}</code>). Paste this ID into{" "}
          <code style={{ fontFamily: "var(--slz-font-mono)", color: themeColors?.text || "#f1f5f9" }}>@stacklenzz/mcp</code> or log search to inspect the request path.
        </div>
      )}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: themeColors?.surfaceSubtle || "#161b28",
          border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
          padding: "0.55rem 0.875rem",
          borderRadius: "var(--slz-radius-md, 0.5rem)",
          marginBottom: "0.875rem",
          fontSize: "0.8125rem",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", minWidth: 0 }}>
          {activeTrace.status === "ok" ? (
            <CheckCircle size={14} color="#10b981" aria-hidden="true" />
          ) : (
            <XCircle size={14} color="#ef4444" aria-hidden="true" />
          )}
          <strong style={{ color: themeColors?.text || "#f1f5f9", fontWeight: 600 }}>{activeTrace.rootSpanName}</strong>
          <span
            className="slz-tabular"
            style={{
              padding: "0.1rem 0.45rem",
              borderRadius: "var(--slz-radius-sm, 0.375rem)",
              background: activeTrace.statusCode && activeTrace.statusCode >= 500 ? "rgba(239, 68, 68, 0.1)" : "rgba(16, 185, 129, 0.1)",
              border: activeTrace.statusCode && activeTrace.statusCode >= 500 ? "1px solid rgba(239, 68, 68, 0.25)" : "1px solid rgba(16, 185, 129, 0.25)",
              color: activeTrace.statusCode && activeTrace.statusCode >= 500 ? "#f87171" : "#34d399",
              fontSize: "0.75rem",
              fontWeight: 600,
            }}
          >
            {activeTrace.statusCode || 200}
          </span>
        </div>

        <div className="slz-tabular" style={{ display: "flex", alignItems: "center", gap: "0.875rem", color: themeColors?.textMuted || "#94a3b8", fontSize: "0.75rem" }}>
          <span>
            Total{" "}
            <strong style={{ color: themeColors?.text || "#f1f5f9", fontWeight: 600 }}>
              {activeTrace.durationMs < 1 ? activeTrace.durationMs.toFixed(2) : activeTrace.durationMs} ms
            </strong>
          </span>
          <span>
            Spans <strong style={{ color: themeColors?.text || "#f1f5f9", fontWeight: 600 }}>{activeTrace.spans.length}</strong>
          </span>
          <span>
            ID{" "}
            <code style={{ fontFamily: "var(--slz-font-mono)", color: themeColors?.text || "#f1f5f9" }}>
              {activeTrace.traceId.slice(-8)}
            </code>
          </span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
        {activeTrace.spans.map((span) => {
          const widthPct = Math.max(4, (span.durationMs / maxDuration) * 100);
          const isExpanded = expandedSpanId === span.id;

          const typeColor =
            span.type === "controller"
              ? "#a855f7"
              : span.type === "interceptor"
              ? "#3b82f6"
              : span.type === "database"
              ? "#10b981"
              : span.type === "middleware"
              ? "#f59e0b"
              : themeColors?.accent || "#38bdf8";

          return (
            <div
              key={span.id}
              style={{
                borderRadius: "var(--slz-radius-md, 0.5rem)",
                background: isExpanded ? themeColors?.surfaceSubtle || "#161b28" : "transparent",
                border: `1px solid ${isExpanded ? themeColors?.borderSubtle || "#1f2536" : "transparent"}`,
                padding: "0.375rem 0.5rem",
              }}
            >
              <button
                type="button"
                className="slz-interactive slz-row"
                aria-expanded={isExpanded}
                onClick={() => setExpandedSpanId(isExpanded ? null : span.id)}
                style={{
                  width: "100%",
                  background: "transparent",
                  border: "none",
                  padding: "0.15rem",
                  borderRadius: "var(--slz-radius-sm, 0.375rem)",
                  display: "grid",
                  gridTemplateColumns: "minmax(140px, 200px) 1fr 72px",
                  alignItems: "center",
                  gap: "0.75rem",
                  cursor: "pointer",
                  textAlign: "left",
                  color: themeColors?.text || "#f1f5f9",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", minWidth: 0 }}>
                  {isExpanded ? <ChevronDown size={13} aria-hidden="true" /> : <ChevronRight size={13} aria-hidden="true" />}
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 500,
                      padding: "0.05rem 0.35rem",
                      borderRadius: "var(--slz-radius-sm, 0.375rem)",
                      background: `${typeColor}1a`,
                      color: typeColor,
                      flexShrink: 0,
                    }}
                  >
                    {span.type}
                  </span>
                  <span
                    style={{
                      fontSize: "0.8125rem",
                      fontWeight: 500,
                      color: themeColors?.text || "#f1f5f9",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {span.name}
                  </span>
                </div>

                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "10px",
                    background: themeColors?.borderSubtle || "#1f2536",
                    borderRadius: "3px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    className="slz-bar"
                    style={{
                      width: `${widthPct}%`,
                      height: "100%",
                      background: typeColor,
                      borderRadius: "3px",
                    }}
                  />
                </div>

                <div
                  className="slz-tabular"
                  style={{
                    textAlign: "right",
                    fontSize: "0.75rem",
                    color: span.durationMs > 200 ? "#fbbf24" : themeColors?.textMuted || "#94a3b8",
                    fontWeight: 600,
                  }}
                >
                  {span.durationMs} ms
                </div>
              </button>

              {isExpanded && span.attributes && (
                <div
                  style={{
                    marginTop: "0.5rem",
                    padding: "0.625rem 0.75rem",
                    borderRadius: "var(--slz-radius-sm, 0.375rem)",
                    background: themeColors?.background || "#0b0d14",
                    border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
                    fontSize: "0.75rem",
                    fontFamily: "var(--slz-font-mono)",
                    color: themeColors?.textMuted || "#94a3b8",
                  }}
                >
                  <pre style={{ margin: 0, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                    {JSON.stringify(span.attributes, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
