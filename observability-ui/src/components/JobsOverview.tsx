import React from "react";
import { Cpu, CheckCircle, XCircle, Play } from "lucide-react";
import { useObservability } from "../context.js";
import { JobMetricsSummary } from "../types.js";

export interface JobsOverviewProps {
  jobs?: JobMetricsSummary;
}

export function JobsOverview({ jobs }: JobsOverviewProps) {
  const { themeColors } = useObservability();

  if (!jobs || jobs.totalJobs === 0) {
    return null;
  }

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
            <Cpu size={16} aria-hidden="true" />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: "0.9375rem", fontWeight: 600, color: themeColors?.text || "#f1f5f9" }}>
              Background jobs
            </h3>
            <p style={{ margin: 0, fontSize: "0.75rem", color: themeColors?.textMuted || "#94a3b8" }}>
              BullMQ, Agenda, cron, and async queue workers
            </p>
          </div>
        </div>

        <div className="slz-tabular" style={{ display: "flex", gap: "0.5rem" }}>
          <span
            style={{
              padding: "0.2rem 0.55rem",
              borderRadius: "var(--slz-radius-sm, 0.375rem)",
              background: "rgba(16, 185, 129, 0.1)",
              border: "1px solid rgba(16, 185, 129, 0.25)",
              color: "#34d399",
              fontSize: "0.75rem",
              fontWeight: 600,
            }}
          >
            {jobs.completedJobs} completed
          </span>
          {jobs.failedJobs > 0 && (
            <span
              style={{
                padding: "0.2rem 0.55rem",
                borderRadius: "var(--slz-radius-sm, 0.375rem)",
                background: "rgba(239, 68, 68, 0.1)",
                border: "1px solid rgba(239, 68, 68, 0.25)",
                color: "#f87171",
                fontSize: "0.75rem",
                fontWeight: 600,
              }}
            >
              {jobs.failedJobs} failed
            </span>
          )}
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "0.75rem",
          marginBottom: "1rem",
        }}
      >
        <div
          style={{
            padding: "0.65rem 0.875rem",
            borderRadius: "var(--slz-radius-md, 0.5rem)",
            background: themeColors?.surfaceSubtle || "#161b28",
            border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
          }}
        >
          <div style={{ fontSize: "0.75rem", color: themeColors?.textMuted || "#94a3b8" }}>Active</div>
          <div className="slz-tabular" style={{ fontSize: "1.125rem", fontWeight: 600, color: themeColors?.text || "#f1f5f9", marginTop: "0.2rem" }}>
            {jobs.activeJobs}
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
          <div style={{ fontSize: "0.75rem", color: themeColors?.textMuted || "#94a3b8" }}>Failure rate</div>
          <div
            className="slz-tabular"
            style={{ fontSize: "1.125rem", fontWeight: 600, color: jobs.failureRate > 0 ? "#f87171" : "#34d399", marginTop: "0.2rem" }}
          >
            {jobs.failureRate}%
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
          <div style={{ fontSize: "0.75rem", color: themeColors?.textMuted || "#94a3b8" }}>Avg duration</div>
          <div className="slz-tabular" style={{ fontSize: "1.125rem", fontWeight: 600, color: themeColors?.text || "#f1f5f9", marginTop: "0.2rem" }}>
            {jobs.avgDurationMs} ms
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
        {jobs.recentJobs.slice(0, 5).map((job) => (
          <div
            key={job.id}
            className="slz-row"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "0.5rem 0.75rem",
              borderRadius: "var(--slz-radius-sm, 0.375rem)",
              background: themeColors?.surfaceSubtle || "#161b28",
              border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
              fontSize: "0.8125rem",
              gap: "0.5rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", minWidth: 0 }}>
              {job.status === "completed" ? (
                <CheckCircle size={14} color="#10b981" aria-hidden="true" />
              ) : job.status === "failed" ? (
                <XCircle size={14} color="#ef4444" aria-hidden="true" />
              ) : (
                <Play size={14} color={themeColors?.accent || "#38bdf8"} aria-hidden="true" />
              )}
              <span style={{ fontWeight: 500, color: themeColors?.text || "#f1f5f9" }}>{job.name}</span>
              <span style={{ color: themeColors?.textMuted || "#94a3b8", fontSize: "0.75rem" }}>
                {job.queue || "default"}
              </span>
            </div>

            <div className="slz-tabular" style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexShrink: 0 }}>
              {job.durationMs !== undefined && (
                <span style={{ color: themeColors?.textMuted || "#94a3b8" }}>{job.durationMs} ms</span>
              )}
              <span
                style={{
                  color:
                    job.status === "completed" ? "#34d399" : job.status === "failed" ? "#f87171" : themeColors?.accent || "#38bdf8",
                  fontWeight: 600,
                  textTransform: "capitalize",
                }}
              >
                {job.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
