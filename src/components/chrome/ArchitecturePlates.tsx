import React from "react";
import { ProjectItem } from "@/data/types";
import { RotorEmblem } from "./Stickers";

/**
 * Hairline-ruled architectural flow diagrams for project case study pages.
 */
export function ArchitecturePlate({
  type,
}: {
  type: NonNullable<ProjectItem["diagramType"]>;
}) {
  if (type === "aerofleet") {
    return (
      <div className="graph-note bg-cream-bright border-t-2 border-b-2 border-ink py-6 px-4 sm:px-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
          <span className="font-semibold text-cobalt">System flow</span>
          <span>Simulated &amp; PX4 telemetry pipeline</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr] gap-3 items-center font-mono text-xs">
          <div className="space-y-2 border-l-4 border-sunflower pl-3 py-1">
            <div className="font-bold text-ink">PX4 SITL + MAVLink</div>
            <div className="text-ink-muted">5-drone asyncio simulator</div>
          </div>
          <span className="text-cobalt font-bold text-center" aria-hidden="true">
            <span className="sm:hidden">↓</span>
            <span className="hidden sm:inline">→</span>
          </span>
          <div className="space-y-1 border-l-4 border-cobalt pl-3 py-1">
            <div className="font-bold text-ink">FastAPI backend</div>
            <div className="text-ink-muted">HMAC auth, alerts &amp; sweeper</div>
          </div>
          <span className="text-cobalt font-bold text-center" aria-hidden="true">
            <span className="sm:hidden">↓</span>
            <span className="hidden sm:inline">→</span>
          </span>
          <div className="space-y-1 border-l-4 border-green pl-3 py-1">
            <div className="font-bold text-ink">PostgreSQL 17 &amp; WS</div>
            <div className="text-ink-muted">Owner-isolated live UI</div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "webhook") {
    return (
      <div className="graph-note bg-cream-bright border-t-2 border-b-2 border-ink py-6 px-4 sm:px-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
          <span className="font-semibold text-cherry-ui">Delivery flow</span>
          <span>PostgreSQL acts as both store and queue</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
          <div className="border-l-4 border-sunflower pl-3 py-1 space-y-1">
            <div className="font-bold text-ink">1. POST /events</div>
            <div className="text-ink-muted">Idempotency-Key · 202 Accepted</div>
          </div>
          <div className="border-l-4 border-cobalt pl-3 py-1 space-y-1">
            <div className="font-bold text-ink">2. PostgreSQL 18</div>
            <div className="text-ink-muted">Atomic fanout + SKIP LOCKED queue</div>
          </div>
          <div className="border-l-4 border-cherry pl-3 py-1 space-y-1">
            <div className="font-bold text-ink">3. Go worker pool</div>
            <div className="text-ink-muted">HMAC, SSRF guard, backoff &amp; DLQ</div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "secureshare") {
    return (
      <div className="graph-note bg-cream-bright border-t-2 border-b-2 border-ink py-6 px-4 sm:px-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
          <span className="font-semibold text-ink">Security boundaries</span>
          <span>Verified locally with MinIO</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
          <div className="border-l-4 border-cobalt pl-3 py-1">
            <div className="font-bold text-ink">Google OIDC</div>
            <div className="text-ink-muted mt-0.5">PKCE S256 · JWKS</div>
          </div>
          <div className="border-l-4 border-sunflower pl-3 py-1">
            <div className="font-bold text-ink">Sessions &amp; CSRF</div>
            <div className="text-ink-muted mt-0.5">Hashed PG · Sync token</div>
          </div>
          <div className="border-l-4 border-green pl-3 py-1">
            <div className="font-bold text-ink">Presigned storage</div>
            <div className="text-ink-muted mt-0.5">Magic-byte · Revocable</div>
          </div>
          <div className="border-l-4 border-pink pl-3 py-1">
            <div className="font-bold text-ink">Redis &amp; audit</div>
            <div className="text-ink-muted mt-0.5">Fail-closed Lua limit</div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "phishshield") {
    return (
      <div className="graph-note bg-cream-bright border-t-2 border-b-2 border-ink py-6 px-4 sm:px-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
          <span className="font-semibold text-cobalt">Detection pipeline</span>
          <span>Hybrid heuristic + DistilBERT scoring</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr] gap-3 items-center font-mono text-xs">
          <div className="border-l-4 border-sunflower pl-3 py-1 space-y-1">
            <div className="font-bold text-ink">MV3 extension</div>
            <div className="text-ink-muted">activeTab &amp; Gmail text</div>
          </div>
          <span className="text-cobalt font-bold text-center" aria-hidden="true">
            <span className="sm:hidden">↓</span>
            <span className="hidden sm:inline">→</span>
          </span>
          <div className="border-l-4 border-cobalt pl-3 py-1 space-y-1">
            <div className="font-bold text-ink">FastAPI + engines</div>
            <div className="text-ink-muted">URL rules (0.4) &amp; DistilBERT (0.6)</div>
          </div>
          <span className="text-cobalt font-bold text-center" aria-hidden="true">
            <span className="sm:hidden">↓</span>
            <span className="hidden sm:inline">→</span>
          </span>
          <div className="border-l-4 border-cherry pl-3 py-1 space-y-1">
            <div className="font-bold text-ink">Verdict &amp; reasons</div>
            <div className="text-ink-muted">Fallback if weights absent</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-band-sunflower border-t-2 border-b-2 border-ink py-6 px-5 flex flex-col sm:flex-row sm:items-center gap-5">
      <RotorEmblem className="w-16 h-16 shrink-0" />
      <div className="space-y-1">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
          Recognition
        </div>
        <div className="font-bold text-lg text-ink">
          Best Model — SRM Department of Physics and Nanotechnology
        </div>
        <div className="font-mono text-xs text-ink-muted">21 April 2025</div>
      </div>
    </div>
  );
}
