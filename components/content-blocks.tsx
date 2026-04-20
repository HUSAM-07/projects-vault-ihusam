import { cn } from "@/lib/utils";

/* ── Architecture / Flow Diagram ────────────────────────────── */

export function FlowDiagram({
  title,
  centerNode,
  childNodes,
}: {
  title: string;
  centerNode: string;
  childNodes: string[];
}) {
  return (
    <div className="my-8 border border-border/50 bg-muted/20 p-6">
      <p className="mb-6 text-sm font-bold tracking-tight">{title}</p>
      <div className="flex flex-col items-center gap-4">
        {/* Center node */}
        <div className="border-2 border-primary bg-primary/10 px-5 py-2.5">
          <span className="text-xs font-semibold text-primary">
            {centerNode}
          </span>
        </div>
        {/* Arrows */}
        <svg
          width="100%"
          height="32"
          className="max-w-md text-muted-foreground/40"
          viewBox="0 0 400 32"
          preserveAspectRatio="xMidYMid meet"
        >
          <style>{`
            .flow-line { animation: flow-draw 1.5s ease-out forwards; stroke-dasharray: 200; stroke-dashoffset: 200; }
            @keyframes flow-draw { to { stroke-dashoffset: 0; } }
          `}</style>
          {childNodes.map((_, i) => {
            const total = childNodes.length;
            const spacing = 400 / (total + 1);
            const x = spacing * (i + 1);
            return (
              <g key={i}>
                <line
                  className="flow-line"
                  x1="200"
                  y1="0"
                  x2={x}
                  y2="24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
                <polygon
                  points={`${x - 3},20 ${x + 3},20 ${x},26`}
                  fill="currentColor"
                />
              </g>
            );
          })}
        </svg>
        {/* Child nodes */}
        <div className="flex flex-wrap justify-center gap-2">
          {childNodes.map((node, i) => (
            <div
              key={i}
              className="border border-border bg-background px-3 py-1.5"
            >
              <span className="text-[11px] font-medium">{node}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Pipeline / Step Diagram ────────────────────────────────── */

export function PipelineDiagram({
  title,
  steps,
}: {
  title: string;
  steps: string[];
}) {
  return (
    <div className="my-8 border border-border/50 bg-muted/20 p-6">
      <p className="mb-6 text-sm font-bold tracking-tight">{title}</p>
      <div className="flex flex-wrap items-center justify-center gap-1">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-1">
            <div
              className={cn(
                "px-3 py-1.5 text-[11px] font-medium",
                i === 0
                  ? "border-2 border-primary bg-primary/10 text-primary"
                  : i === steps.length - 1
                    ? "border-2 border-emerald-500/50 bg-emerald-500/10 text-emerald-400"
                    : "border border-border bg-background"
              )}
            >
              {step}
            </div>
            {i < steps.length - 1 && (
              <svg width="20" height="12" className="text-muted-foreground/40 flex-shrink-0">
                <line x1="0" y1="6" x2="14" y2="6" stroke="currentColor" strokeWidth="1.5" />
                <polygon points="12,3 18,6 12,9" fill="currentColor" />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Code Panel ─────────────────────────────────────────────── */

export function CodePanel({
  label,
  code,
}: {
  label: string;
  code: string;
}) {
  return (
    <div className="my-6 border border-border/50 overflow-hidden">
      <div className="border-b border-border/50 bg-muted/30 px-4 py-2">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          {label}
        </span>
      </div>
      <pre className="overflow-x-auto p-4 text-xs leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

/* ── Split Panels ───────────────────────────────────────────── */

export function SplitPanels({
  panels,
}: {
  panels: {
    label: string;
    content?: string;
    code?: string;
    checks?: string[];
  }[];
}) {
  return (
    <div className="my-6 grid gap-0 border border-border/50 sm:grid-cols-2">
      {panels.map((panel, i) => (
        <div
          key={i}
          className={cn(
            "border-border/50 p-4",
            i < panels.length - 1 && "border-b sm:border-b-0 sm:border-r",
            i % 2 === 1 && panels.length > 2 && "sm:border-r-0"
          )}
        >
          <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            {panel.label}
          </span>
          {panel.code && (
            <pre className="mt-3 text-xs leading-relaxed">
              <code>{panel.code}</code>
            </pre>
          )}
          {panel.content && (
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              {panel.content}
            </p>
          )}
          {panel.checks && (
            <div className="mt-3 space-y-1.5">
              {panel.checks.map((check, j) => (
                <div key={j} className="flex items-center gap-2">
                  <svg width="14" height="14" className="flex-shrink-0 text-emerald-500">
                    <polyline
                      points="3,7 6,10 11,4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-xs text-emerald-400">{check}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ── Callout Box ────────────────────────────────────────────── */

export function Callout({
  text,
  variant = "info",
}: {
  text: string;
  variant?: "info" | "warning" | "insight";
}) {
  const styles = {
    info: "border-l-primary/60 bg-primary/5",
    warning: "border-l-amber-500/60 bg-amber-500/5",
    insight: "border-l-emerald-500/60 bg-emerald-500/5",
  };

  return (
    <div
      className={cn(
        "my-6 border border-border/50 border-l-2 p-4",
        styles[variant]
      )}
    >
      <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
    </div>
  );
}

/* ── Metric Cards ───────────────────────────────────────────── */

export function MetricCards({
  metrics,
}: {
  metrics: { label: string; value: string; sub?: string }[];
}) {
  return (
    <div className="my-6 grid grid-cols-2 gap-0 border border-border/50 sm:grid-cols-4">
      {metrics.map((metric, i) => (
        <div
          key={i}
          className={cn(
            "p-4",
            i < metrics.length - 1 && "border-r border-border/50",
            "[&:nth-child(2)]:border-r-0 sm:[&:nth-child(2)]:border-r",
            i < metrics.length - 2 && "border-b border-border/50 sm:border-b-0"
          )}
        >
          <p className="text-lg font-bold text-primary">{metric.value}</p>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
            {metric.label}
          </p>
          {metric.sub && (
            <p className="mt-0.5 text-[10px] text-muted-foreground/60">
              {metric.sub}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

/* ── Comparison Table ───────────────────────────────────────── */

export function ComparisonTable({
  title,
  headers,
  rows,
}: {
  title: string;
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="my-6 border border-border/50 overflow-hidden">
      <div className="border-b border-border/50 bg-muted/30 px-4 py-2.5">
        <span className="text-sm font-bold tracking-tight">{title}</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border/50 bg-muted/10">
              {headers.map((h, i) => (
                <th
                  key={i}
                  className="px-4 py-2.5 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-b border-border/30 last:border-b-0">
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className={cn(
                      "px-4 py-2.5",
                      j === 0 ? "font-medium" : "text-muted-foreground"
                    )}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
