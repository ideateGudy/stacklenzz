import React from "react";
import { Target, AlertTriangle, ShieldCheck, Flame, Zap } from "lucide-react";
import { useObservability } from "../context.js";
import { ObservabilitySnapshot } from "../types.js";

export interface SloCardProps {
  slo?: ObservabilitySnapshot["slo"];
  summary?: ObservabilitySnapshot["summary"];
}

export function SloCard({ slo, summary }: SloCardProps) {
  const { themeColors } = useObservability();

  if (!slo) return null;

  const { availabilityTarget, currentAvailability, errorBudgetPercent, burnRate, status } = slo;

  const statusColor =
    status === "healthy" ? "#34d399" : status === "at_risk" ? "#fbbf24" : "#f87171";
  const statusBarColor =
    status === "healthy" ? "#10b981" : status === "at_risk" ? "#f59e0b" : "#ef4444";
  const statusBg =
    status === "healthy"
      ? "rgba(16, 185, 129, 0.1)"
      : status === "at_risk"
      ? "rgba(245, 158, 11, 0.1)"
      : "rgba(239, 68, 68, 0.1)";
  const statusBorder =
    status === "healthy"
      ? "rgba(16, 185, 129, 0.25)"
      : status === "at_risk"
      ? "rgba(245, 158, 11, 0.28)"
      : "rgba(239, 68, 68, 0.28)";

  const statusLabel =
    status === "healthy" ? "Healthy" : status === "at_risk" ? "At risk" : "Breached";

  return (
    <div
      className="slz-card"
      style={{
        background: themeColors?.cardBg || "#11141e",
        border: `1px solid ${themeColors?.cardBorder || "#1f2536"}`,
        borderRadius: "var(--slz-radius-lg, 0.75rem)",
        padding: "1.25rem",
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
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
          <div
            style={{
              width: "2rem",
              height: "2rem",
              borderRadius: "var(--slz-radius-md, 0.5rem)",
              background: statusBg,
              border: `1px solid ${statusBorder}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: statusColor,
            }}
          >
            <Target size={16} aria-hidden="true" />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: "0.9375rem", fontWeight: 600, color: themeColors?.text || "#f1f5f9" }}>
              Service level objective
            </h3>
            <p className="slz-tabular" style={{ margin: 0, fontSize: "0.75rem", color: themeColors?.textMuted || "#94a3b8" }}>
              Target availability {availabilityTarget}% (rolling period)
            </p>
          </div>
        </div>

        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.35rem",
            padding: "0.2rem 0.6rem",
            borderRadius: "var(--slz-radius-sm, 0.375rem)",
            background: statusBg,
            color: statusColor,
            border: `1px solid ${statusBorder}`,
            fontSize: "0.75rem",
            fontWeight: 600,
          }}
        >
          {status === "healthy" ? (
            <ShieldCheck size={13} aria-hidden="true" />
          ) : (
            <AlertTriangle size={13} aria-hidden="true" />
          )}
          {statusLabel}
        </span>
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <div
          className="slz-tabular"
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "0.5rem",
            fontSize: "0.8125rem",
            marginBottom: "0.4rem",
            color: themeColors?.textMuted || "#94a3b8",
          }}
        >
          <span>
            Remaining error budget{" "}
            <strong style={{ color: statusColor, fontWeight: 600 }}>{errorBudgetPercent}%</strong>
          </span>
          <span>
            Current availability{" "}
            <strong style={{ color: themeColors?.text || "#f1f5f9", fontWeight: 600 }}>
              {currentAvailability}%
            </strong>
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={Math.max(0, Math.min(100, errorBudgetPercent))}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Remaining error budget"
          style={{
            width: "100%",
            height: "6px",
            borderRadius: "9999px",
            background: themeColors?.surfaceSubtle || "#161b28",
            border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
            overflow: "hidden",
          }}
        >
          <div
            className="slz-bar"
            style={{
              width: `${Math.max(0, Math.min(100, errorBudgetPercent))}%`,
              height: "100%",
              background: statusBarColor,
              transition: "width 250ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "0.75rem", fontSize: "0.8125rem" }}>
        <div
          style={{
            padding: "0.65rem 0.875rem",
            borderRadius: "var(--slz-radius-md, 0.5rem)",
            background: themeColors?.surfaceSubtle || "#161b28",
            border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
          }}
        >
          <div style={{ color: themeColors?.textMuted || "#94a3b8", display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.75rem" }}>
            <Flame size={13} aria-hidden="true" />
            Burn rate
          </div>
          <div
            className="slz-tabular"
            style={{ fontSize: "1.125rem", fontWeight: 600, color: burnRate > 1 ? "#f87171" : "#34d399", marginTop: "0.2rem" }}
          >
            {burnRate}x
          </div>
          <div style={{ fontSize: "0.75rem", color: themeColors?.textMuted || "#94a3b8" }}>
            {burnRate > 1 ? "Above budget pace" : "Within budget"}
          </div>
        </div>

        <div
          style={{
            padding: "0.65rem 0.875rem",
            borderRadius: "var(--slz-radius-md, 0.5rem)",
            background: themeColors?.surfaceSubtle || "#161b28",
            border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
          }}
        >
          <div style={{ color: themeColors?.textMuted || "#94a3b8", display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.75rem" }}>
            <Zap size={13} aria-hidden="true" />
            Active error rate
          </div>
          <div
            className="slz-tabular"
            style={{ fontSize: "1.125rem", fontWeight: 600, color: summary?.errorRate && summary.errorRate > 0 ? "#f87171" : "#34d399", marginTop: "0.2rem" }}
          >
            {summary?.errorRate ?? 0}%
          </div>
          <div className="slz-tabular" style={{ fontSize: "0.75rem", color: themeColors?.textMuted || "#94a3b8" }}>
            Max allowed {(100 - availabilityTarget).toFixed(2)}%
          </div>
        </div>

        <div
          style={{
            padding: "0.65rem 0.875rem",
            borderRadius: "var(--slz-radius-md, 0.5rem)",
            background: themeColors?.surfaceSubtle || "#161b28",
            border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
          }}
        >
          <div style={{ color: themeColors?.textMuted || "#94a3b8", display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.75rem" }}>
            <ShieldCheck size={13} aria-hidden="true" />
            Compliance
          </div>
          <div style={{ fontSize: "1.125rem", fontWeight: 600, color: statusColor, marginTop: "0.2rem" }}>
            {status === "healthy" ? "Compliant" : status === "at_risk" ? "Warning" : "Breached"}
          </div>
          <div className="slz-tabular" style={{ fontSize: "0.75rem", color: themeColors?.textMuted || "#94a3b8" }}>
            Target {availabilityTarget}%
          </div>
        </div>
      </div>
    </div>
  );
}
