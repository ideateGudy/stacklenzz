import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useObservability } from "../context.js";

export interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: {
    value: string;
    isPositive?: boolean;
  };
  icon?: React.ReactNode;
  rightElement?: React.ReactNode;
  statusColor?: "green" | "emerald" | "amber" | "rose" | "blue" | "indigo";
}

export function MetricCard({
  title,
  value,
  subtitle,
  trend,
  icon,
  rightElement,
}: MetricCardProps) {
  const { themeColors } = useObservability();

  return (
    <div
      className="slz-card"
      style={{
        background: themeColors?.cardBg || "#11141e",
        border: `1px solid ${themeColors?.cardBorder || "#1f2536"}`,
        borderRadius: "var(--slz-radius-lg, 0.75rem)",
        padding: "1.125rem 1.25rem",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minWidth: 0,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem" }}>
        <div style={{ minWidth: 0 }}>
          <span
            style={{
              fontSize: "0.8125rem",
              fontWeight: 500,
              color: themeColors?.textMuted || "#94a3b8",
            }}
          >
            {title}
          </span>
          <div
            className="slz-tabular"
            style={{
              fontSize: "1.625rem",
              fontWeight: 600,
              color: themeColors?.text || "#f1f5f9",
              marginTop: "0.375rem",
              letterSpacing: "-0.025em",
              lineHeight: 1.15,
            }}
          >
            {value}
          </div>
        </div>
        {(rightElement || icon) && (
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0 }}>
            {rightElement}
            {icon && (
              <div
                style={{
                  width: "2rem",
                  height: "2rem",
                  borderRadius: "var(--slz-radius-md, 0.5rem)",
                  background: themeColors?.surfaceSubtle || "#161b28",
                  border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: themeColors?.textMuted || "#94a3b8",
                }}
              >
                {icon}
              </div>
            )}
          </div>
        )}
      </div>

      {(subtitle || trend) && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "0.5rem",
            marginTop: "0.875rem",
            paddingTop: "0.75rem",
            borderTop: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
            fontSize: "0.8125rem",
            color: themeColors?.textMuted || "#94a3b8",
          }}
        >
          {trend && (
            <span
              className="slz-tabular"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.125rem",
                fontWeight: 600,
                color: trend.isPositive ? "#10b981" : "#f43f5e",
              }}
            >
              {trend.isPositive ? <ArrowUpRight size={14} aria-hidden="true" /> : <ArrowDownRight size={14} aria-hidden="true" />}
              {trend.value}
            </span>
          )}
          {subtitle && <span>{subtitle}</span>}
        </div>
      )}
    </div>
  );
}

export function MetricGrid({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "1rem",
        marginBottom: "1.25rem",
      }}
    >
      {children}
    </div>
  );
}
