---
name: shared-dashboard-and-charts
description: Cross-platform catalog of 20 analytics and visualization patterns (10 Dashboard Designs, 10 Chart Animations) for web, mobile, and desktop apps.
platform: shared
sections: [dashboard, analytics, charts, data-viz, admin, reporting]
tags: [dashboard, charts, analytics, kpi, kanban, heatmap, data-viz]
requires: [shared-design-tokens]
---

# Shared Dashboards & Chart Animations

Platform-agnostic data layout and visualization patterns for **web, mobile, and desktop**. Keep tabular numbers aligned (`tabular-nums`), provide accessible text summaries for charts, and honor reduced-motion settings.

## 10 Dashboard Designs
| # | Pattern | Best for |
|---|---|---|
| 1 | **SaaS Revenue** | MRR headline KPI + trend line + 4 secondary cards |
| 2 | **Live Feed** | Real-time signups/orders stream + today's total |
| 3 | **Glass Analytics** | Dark-mode layered translucent metric cards |
| 4 | **Health Score** | Semi-circular gauge + uptime/latency/error rows |
| 5 | **Kanban Board** | Drag-and-drop status columns (Todo / Doing / Done) |
| 6 | **Donut Chart** | Center total + segmented breakdown legend |
| 7 | **Streak Heatmap** | Calendar grid of daily activity intensity |
| 8 | **Funnel** | Horizontal drop-off stages with conversion % |
| 9 | **Live Logs** | Monospace streaming console + status filter/alerts |
| 10 | **AI Summary** | Plain-English narrative insight card + metric deltas |

## 10 Chart Animations
| # | Pattern | Technique / rule |
|---|---|---|
| 1 | **Bar Grow** | `scaleY(0→1)` from bottom with short stagger |
| 2 | **Line Draw** | SVG path `stroke-dashoffset` draw-in |
| 3 | **Donut Fill** | Ring segment `stroke-dashoffset` sweep |
| 4 | **Bar Race** | Smooth position/width reorder across time steps |
| 5 | **Area Wave** | Line draw + soft faded gradient area fill |
| 6 | **Radial Bars** | Concentric progress arcs sweeping clockwise |
| 7 | **Live Ticker** | Smooth appended point + current price/value flash |
| 8 | **Heatmap** | Cell opacity stagger from origin |
| 9 | **Funnel** | Sequential bar width reveals top-to-bottom |
| 10 | **Sparkline Cards** | Compact inline trend lines beside KPI values |

## Checklist
- [ ] All numeric KPIs use `tabular-nums` so live updates never jitter layout
- [ ] Every chart has an accessible title/summary or table fallback (never color-only meaning)
- [ ] Reduced motion renders final chart values immediately with zero sweep delay
- [ ] Responsive reflows cleanly down to mobile (`360px`) without horizontal page scroll
