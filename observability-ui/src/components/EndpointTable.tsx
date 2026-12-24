import React, { useState } from "react";
import { EndpointMetricSummary } from "../types.js";
import { Search } from "lucide-react";
import { useObservability } from "../context.js";

export interface EndpointTableProps {
  endpoints: EndpointMetricSummary[];
}

export function EndpointTable({ endpoints }: EndpointTableProps) {
  const { themeColors } = useObservability();
  const [searchTerm, setSearchTerm] = useState("");

  const getMethodBadgeStyle = (method: string) => {
    switch (method.toUpperCase()) {
      case "GET":
        return { bg: "rgba(16, 185, 129, 0.1)", text: "#34d399", border: "rgba(16, 185, 129, 0.25)" };
      case "POST":
        return { bg: "rgba(59, 130, 246, 0.1)", text: "#60a5fa", border: "rgba(59, 130, 246, 0.25)" };
      case "PUT":
      case "PATCH":
        return { bg: "rgba(245, 158, 11, 0.1)", text: "#fbbf24", border: "rgba(245, 158, 11, 0.25)" };
      case "DELETE":
        return { bg: "rgba(239, 68, 68, 0.1)", text: "#f87171", border: "rgba(239, 68, 68, 0.25)" };
      default:
        return { bg: "rgba(148, 163, 184, 0.1)", text: "#cbd5e1", border: "rgba(148, 163, 184, 0.25)" };
    }
  };

  const filteredEndpoints = endpoints.filter((ep) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return ep.route.toLowerCase().includes(term) || ep.method.toLowerCase().includes(term);
  });

  return (
    <div
      className="slz-card"
      style={{
        background: themeColors?.cardBg || "#11141e",
        border: `1px solid ${themeColors?.cardBorder || "#1f2536"}`,
        borderRadius: "var(--slz-radius-lg, 0.75rem)",
        padding: "1.25rem",
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", flexWrap: "wrap", gap: "0.75rem" }}>
        <div>
          <h3 style={{ fontSize: "0.9375rem", fontWeight: 600, color: themeColors?.text || "#f1f5f9", margin: 0 }}>
            Top endpoints
          </h3>
          <span className="slz-tabular" style={{ fontSize: "0.8125rem", color: themeColors?.textMuted || "#94a3b8" }}>
            {filteredEndpoints.length} of {endpoints.length} routes
          </span>
        </div>

        <div style={{ position: "relative", minWidth: "220px", maxWidth: "100%" }}>
          <Search
            size={14}
            color={themeColors?.textMuted || "#94a3b8"}
            aria-hidden="true"
            style={{ position: "absolute", left: "0.7rem", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
          />
          <input
            type="text"
            className="slz-input"
            aria-label="Filter endpoints by route or HTTP method"
            placeholder="Filter route or method..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: "100%",
              background: themeColors?.surfaceSubtle || "#161b28",
              border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
              borderRadius: "var(--slz-radius-md, 0.5rem)",
              padding: "0.4rem 0.75rem 0.4rem 2.1rem",
              fontSize: "0.8125rem",
              color: themeColors?.text || "#f1f5f9",
            }}
          />
        </div>
      </div>

      <div className="slz-scroll" style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.8125rem" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${themeColors?.cardBorder || "#1f2536"}`, color: themeColors?.textMuted || "#94a3b8" }}>
              <th scope="col" style={{ padding: "0.625rem 0.5rem", fontWeight: 500 }}>Method</th>
              <th scope="col" style={{ padding: "0.625rem 0.5rem", fontWeight: 500 }}>Route</th>
              <th scope="col" style={{ padding: "0.625rem 0.5rem", fontWeight: 500, textAlign: "right" }}>Requests</th>
              <th scope="col" style={{ padding: "0.625rem 0.5rem", fontWeight: 500, textAlign: "right" }}>Avg</th>
              <th scope="col" style={{ padding: "0.625rem 0.5rem", fontWeight: 500, textAlign: "right" }}>P95</th>
              <th scope="col" style={{ padding: "0.625rem 0.5rem", fontWeight: 500, textAlign: "right" }}>Errors</th>
            </tr>
          </thead>
          <tbody>
            {filteredEndpoints.map((ep, i) => {
              const badge = getMethodBadgeStyle(ep.method);
              return (
                <tr
                  key={`${ep.method}-${ep.route}-${i}`}
                  className="slz-row"
                  style={{
                    borderBottom: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
                    color: themeColors?.text || "#f1f5f9",
                  }}
                >
                  <td style={{ padding: "0.65rem 0.5rem" }}>
                    <span
                      style={{
                        display: "inline-block",
                        padding: "0.15rem 0.45rem",
                        borderRadius: "var(--slz-radius-sm, 0.375rem)",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        background: badge.bg,
                        color: badge.text,
                        border: `1px solid ${badge.border}`,
                      }}
                    >
                      {ep.method}
                    </span>
                  </td>
                  <td style={{ padding: "0.65rem 0.5rem", fontFamily: "var(--slz-font-mono)", color: themeColors?.text || "#f1f5f9" }}>
                    {ep.route}
                  </td>
                  <td className="slz-tabular" style={{ padding: "0.65rem 0.5rem", textAlign: "right", fontWeight: 500 }}>
                    {ep.requests.toLocaleString()}
                  </td>
                  <td
                    className="slz-tabular"
                    style={{ padding: "0.65rem 0.5rem", textAlign: "right", color: ep.avgDurationMs > 200 ? "#fbbf24" : themeColors?.textMuted || "#94a3b8" }}
                  >
                    {ep.avgDurationMs} ms
                  </td>
                  <td
                    className="slz-tabular"
                    style={{ padding: "0.65rem 0.5rem", textAlign: "right", color: ep.p95DurationMs > 300 ? "#f87171" : themeColors?.textMuted || "#94a3b8" }}
                  >
                    {ep.p95DurationMs} ms
                  </td>
                  <td className="slz-tabular" style={{ padding: "0.65rem 0.5rem", textAlign: "right" }}>
                    {ep.errorCount > 0 ? (
                      <span style={{ color: "#f87171", fontWeight: 600 }}>
                        {ep.errorCount.toLocaleString()}
                      </span>
                    ) : (
                      <span style={{ color: themeColors?.textMuted || "#94a3b8" }}>0</span>
                    )}
                  </td>
                </tr>
              );
            })}
            {filteredEndpoints.length === 0 && (
              <tr>
                <td colSpan={6} style={{ padding: "2rem", textAlign: "center", color: themeColors?.textMuted || "#94a3b8" }}>
                  {endpoints.length === 0
                    ? "No endpoint requests recorded yet."
                    : `No routes match "${searchTerm}".`}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
