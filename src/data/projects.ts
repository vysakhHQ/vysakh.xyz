import { ProjectItem } from "./types";

export const projects: ProjectItem[] = [
  {
    slug: "aerofleet",
    index: "01",
    title: "AeroFleet",
    shortTitle: "AeroFleet",
    category: "Drone Fleet Telemetry Platform",
    tagline: "Authenticated telemetry ingestion, live WebSocket streaming, PX4 SITL bridge & automated alerting.",
    summary:
      "Full-stack ground-side telemetry platform built to ingest structured flight data from simulated fleets and PX4/MAVLink autopilots, isolate operator fleets, stream live updates, and flag battery or connectivity issues automatically.",
    description: [
      "Small drone operators and robotics teams need a reliable ground backend that takes noisy autopilot packets, validates and stores time-series history safely, isolates each operator's fleet, and raises timely alerts when batteries drop or links go dark.",
      "AeroFleet wires the full pipeline in one modular repo: per-drone HMAC-SHA256 authenticated ingestion in FastAPI, async PostgreSQL 17 persistence with Alembic migrations, owner-scoped WebSocket broadcasting, a five-drone asyncio simulator, a live pymavlink PX4 SITL bridge, SHA-pinned 7-job GitHub Actions CI, and validated AWS EC2 Terraform configuration.",
    ],
    timeframe: "2026",
    accent: "cobalt",
    stack: [
      "FastAPI",
      "PostgreSQL 17",
      "React",
      "TypeScript",
      "WebSockets",
      "Docker Compose",
      "PX4 SITL",
      "MAVLink",
      "GitHub Actions",
      "Terraform",
    ],
    highlights: [
      "Per-drone X-Drone-API-Key authentication with HMAC-SHA256 storage, rotation, and instant revocation.",
      "Argon2id passwords, HttpOnly JWT cookies, CSRF validation, and strict owner isolation on every query.",
      "Owner-isolated WS /api/v1/ws/telemetry stream with periodic auth revalidation and ping/pong keep-alive.",
      "Transactional battery alerts (<25% warning, <10% critical, >=25% recovery) plus asyncio offline detector using FOR UPDATE SKIP LOCKED (15 s timeout).",
      "Five-drone asyncio simulator and live pymavlink PX4 SITL (gz_x500) bridge with wraparound and reboot handling.",
      "7-job SHA-pinned GitHub Actions CI pipeline and 13/13 mocked Terraform validation tests.",
    ],
    evidence: [
      {
        label: "Local load test · 100 drones",
        value: "~93.2 req/s",
        context:
          "1.0 Hz, 20 s measured window on local dev Compose stack (uvicorn --reload, single worker, max 15 DB connections): 1,864 / 1,864 HTTP 201, 0 errors.",
      },
      {
        label: "Local HTTP p95 latency",
        value: "~598 ms",
        context:
          "598.37 ms HTTP p95 (p50 66.18 ms) and 544.01 ms WebSocket p95 (1,864 / 1,864 matched) at the 100-drone tier. Higher tiers (250, 500) degraded under dev-stack contention with 0 missing DB rows.",
      },
      {
        label: "Infrastructure status",
        value: "IaC validated",
        context:
          "AWS EC2 Terraform modules and Caddy config pass mocked checks locally — not deployed to AWS or running on EC2.",
      },
    ],
    honestyNote:
      "All load-test metrics above come from the local development Docker Compose stack (single worker with uvicorn --reload on Windows), not a production host. AWS Terraform infrastructure is validated locally and has not been deployed to EC2.",
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/vysakhHQ/aerofleet",
        external: true,
      },
    ],
    featured: true,
    diagramType: "aerofleet",
  },
  {
    slug: "webhook-delivery-service",
    index: "02",
    title: "Webhook Delivery Service",
    shortTitle: "Webhook Service",
    category: "Go & PostgreSQL Persistent Queue",
    tagline: "At-least-once webhook delivery with SKIP LOCKED workers, lease recovery, SSRF defenses & DLQ replay.",
    summary:
      "Production-minded webhook service in Go and PostgreSQL 18 where PostgreSQL serves as both the durable store and the job queue — no Redis, Kafka, or extra broker required.",
    description: [
      "Sending a single HTTP POST is easy; delivering webhooks reliably when receivers stall, time out, or workers crash mid-flight is where things get interesting.",
      "Built as two Go binaries (API server + concurrent worker pool) plus a React monitoring console, this service commits event ingestion and fanout deliveries atomically before returning 202 Accepted, encrypts endpoint secrets with AES-256-GCM, blocks SSRF and DNS rebinding on outbound dials, and recovers abandoned jobs through expiring PostgreSQL leases.",
    ],
    timeframe: "2026",
    accent: "cherry",
    stack: ["Go", "PostgreSQL 18", "Docker Compose", "React", "TypeScript", "k6"],
    highlights: [
      "Endpoint CRUD with event-type subscriptions, secret rotation, and SHA-256 hashed X-API-Key authentication.",
      "AES-256-GCM secret encryption with AAD binding and HMAC-SHA256 outgoing webhook signatures.",
      "SSRF URL validation and DNS-rebinding-safe outbound dialing (DisableKeepAlives: true).",
      "Race-safe Idempotency-Key deduplication (ON CONFLICT DO NOTHING) and atomic transactional fanout.",
      "Concurrent workers claiming jobs via FOR UPDATE SKIP LOCKED with expiring leases and a dedicated lease-recovery loop.",
      "Exponential backoff with jitter, Retry-After support, dead-letter queue, manual retry, and history-preserving replay.",
      "Unit tests, PostgreSQL 18 integration tests, and a real OS-process worker crash test.",
    ],
    evidence: [
      {
        label: "Local k6 ingestion test",
        value: "2,030 req/s",
        context:
          "30,464 requests (10 VUs, 15 s, 20% duplicate idempotency ratio) on local Docker Compose loopback: 0.00% errors, 24,349 / 24,349 rows persisted.",
      },
      {
        label: "Local k6 P95 latency",
        value: "7.51 ms",
        context: "P50 4.49 ms / P95 7.51 ms / P99 11.27 ms on local loopback (no WAN/TLS latency).",
      },
    ],
    honestyNote:
      "Benchmarks were executed against local Docker Compose on loopback without public internet latency or TLS handshakes. Repository documents single active encryption key configuration and bootstrap CLI key creation.",
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/vysakhHQ/webhook-delivery-service",
        external: true,
      },
      {
        label: "Read Write-up on DEV.to",
        href: "https://dev.to/vysakh/building-a-reliable-webhook-delivery-service-in-go-1cfc",
        external: true,
      },
    ],
    featured: true,
    diagramType: "webhook",
  },
  {
    slug: "secureshare",
    index: "03",
    title: "SecureShare",
    shortTitle: "SecureShare",
    category: "Security-Focused File Sharing",
    tagline: "Google OIDC + PKCE auth, hashed server sessions, CSRF protection, presigned uploads & audit logging.",
    summary:
      "Private file-sharing monorepo built with NestJS, React, TypeScript, PostgreSQL 18, Prisma 7, Redis 8, and S3-compatible storage (MinIO locally).",
    description: [
      "SecureShare explores how every layer of a private file-sharing web app can be locked down explicitly instead of relying on implicit defaults.",
      "Across 8 local milestones, it implements Authorization Code + PKCE S256 Google OIDC login with JWKS signature verification, SHA-256-hashed PostgreSQL sessions with rotation, synchronizer-token and Origin/Referer CSRF guards, direct-to-bucket presigned uploads with magic-byte checks, revocable bearer share links, owner-only audit logs, and fail-closed Redis rate limiting.",
    ],
    timeframe: "2026",
    accent: "green",
    stack: [
      "NestJS",
      "React",
      "TypeScript",
      "PostgreSQL 18",
      "Prisma 7",
      "Redis 8",
      "S3 / MinIO",
    ],
    highlights: [
      "Google OIDC (Authorization Code + PKCE S256) with explicit JWKS signature, issuer, audience, expiry, and nonce verification.",
      "SHA-256-hashed server-side PostgreSQL sessions with rotation and HttpOnly SameSite=Lax cookies.",
      "Synchronizer-token (X-CSRF-Token) plus Origin/Referer CSRF protection and strict API security headers.",
      "Direct-to-S3/MinIO presigned PUT/GET URLs (If-None-Match: *), magic-byte inspection, and streaming UTF-8 validation.",
      "Expiring, permanently revocable 256-bit bearer share links stored strictly as SHA-256 hashes (no-referrer).",
      "Persistent owner-only audit logs and atomic Lua fixed-window Redis rate limiting (fail-closed 503).",
      "Verified access control with Vitest and Supertest: unrelated users receive 404 while permitted users can access files.",
    ],
    honestyNote:
      "Local verification runs against PostgreSQL, Redis, and MinIO in Docker Compose. Real Google OAuth sign-in and AWS S3 IAM/KMS behavior have not been verified in a deployed production environment.",
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/vysakhHQ/secure-file-sharing",
        external: true,
      },
    ],
    featured: true,
    diagramType: "secureshare",
  },
  {
    slug: "phishshield-srm",
    index: "04",
    title: "PhishShield-SRM",
    shortTitle: "PhishShield",
    category: "Hybrid Phishing Detection (MV3 + FastAPI)",
    tagline: "Chrome extension & FastAPI backend pairing rule-based URL heuristics with a fine-tuned DistilBERT classifier.",
    summary:
      "A minimal-permission Manifest V3 Chrome extension and FastAPI backend built for SRMIST students, fusing a rule-based URL heuristic engine with a fine-tuned DistilBERT email classifier to score active tabs and Gmail threads.",
    description: [
      "PhishShield-SRM combines fast, explainable URL heuristics with NLP email classification so users get both a risk verdict and clear human-readable reasons for suspicious pages or messages.",
      "The public repository houses the activeTab-only Chrome extension, a FastAPI inference service combining heuristic and DistilBERT scores (0.4 × heuristic + 0.6 × NLP, with a high-risk override at >= 50), graceful heuristic-only fallback when weights aren't loaded, a CPU-only Dockerfile, unit and API tests, and GitHub Actions CI.",
    ],
    timeframe: "2026",
    accent: "cobalt",
    stack: [
      "Python",
      "FastAPI",
      "DistilBERT",
      "PyTorch",
      "Chrome Extension (MV3)",
      "Docker",
      "GitHub Actions",
    ],
    highlights: [
      "Minimal-permission Chrome Manifest V3 extension (activeTab only) extracting visible text from active tabs and Gmail threads.",
      "Rule-based URL engine covering SRMIST and brand impersonation, homograph/IDN punycode, suspicious TLDs, raw IPv4/IPv6 hosts, URL shorteners, and urgency keywords.",
      "FastAPI backend fusing heuristic and fine-tuned distilbert-base-uncased scores (0.4 × heuristic + 0.6 × NLP) with heuristic-only fallback mode.",
      "Model weights (~255 MB) hosted via GitHub Releases rather than Git history; CPU-only Docker container reads PORT.",
      "Unit tests (stdlib unittest) and FastAPI TestClient endpoint tests executed automatically in GitHub Actions CI.",
    ],
    evidence: [
      {
        label: "PhishTank heuristic benchmark",
        value: "233 / 5,000",
        context:
          "4.7% flagged (>= 30) and 7 (0.1%) flagged (>= 50), avg score 6.9 on the local 5,000-URL PhishTank split (heuristic-only).",
      },
      {
        label: "Tranco false-positive check",
        value: "1 / 5,000",
        context:
          "0.0% rounded flagged (>= 30) and 0 flagged (>= 50), avg score 0.7 on the local 5,000-URL Tranco legitimate split.",
      },
    ],
    honestyNote:
      "The public repo explicitly documents honest limitations: lexical URL rules miss clean-path compromised HTTPS domains, DistilBERT weights were fine-tuned on the historical CEAS_08 (2008) corpus, and only Gmail extraction is currently implemented.",
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/vysakhHQ/phishshield",
        external: true,
      },
    ],
    featured: true,
    diagramType: "phishshield",
  },
  {
    slug: "accordify",
    index: "05",
    title: "Accordify",
    shortTitle: "Accordify",
    category: "AI Contract Intelligence (CopterCode)",
    tagline: "Live legal agreement platform — full-stack internship work with Next.js, React, NestJS & Supabase.",
    summary:
      "AI-powered contract generation platform developed at CopterCode (IIT Madras Research Park). During my Jul–Aug 2026 internship, I built full-stack features, authentication, and backend integrations in a 10-member team.",
    description: [
      "Accordify is a proprietary legal operating system and digital agreement platform built by CopterCode to help teams draft, review, and manage structured contracts.",
      "Working as a Software Developer Intern in a 10-member team (Jul–Aug 2026), I built full-stack features using Next.js, React, TypeScript, NestJS, and Supabase, and implemented authentication and backend integrations using Git and GitHub.",
    ],
    role: "Software Developer Intern",
    timeframe: "Jul – Aug 2026",
    team: "10 members",
    accent: "pink",
    stack: ["Next.js", "React", "TypeScript", "NestJS", "Supabase"],
    highlights: [
      "Built full-stack features for Accordify across frontend and backend surfaces.",
      "Implemented authentication and backend integrations with NestJS and Supabase.",
      "Collaborated in a 10-member team using Git and GitHub; recognized as Outstanding Summer Intern (July 2026).",
    ],
    honestyNote:
      "Source code is proprietary to CopterCode. Image shown is a real product capture of Accordify.",
    links: [
      {
        label: "Live Product",
        href: "https://accordify.coptercode.co.in/",
        external: true,
      },
    ],
    media: [
      {
        src: "/projects/accordify/landing-dark.png",
        alt: "Accordify dark product landing interface screenshot",
        caption: "Accordify live product interface",
        width: 1895,
        height: 921,
      },
    ],
    featured: true,
  },
  {
    slug: "smart-irrigocopter",
    index: "06",
    title: "Smart Irrigocopter",
    shortTitle: "Irrigocopter",
    category: "Precision Agriculture · SRM UROP Research",
    tagline: "IoT and UAV precision irrigation system — awarded Best Model (21 April 2025).",
    summary:
      "An IoT and UAV system for precision irrigation developed under SRM UROP (Sep 2025–Present) and recognized with the Best Model award from SRM’s Department of Physics and Nanotechnology on 21 April 2025.",
    description: [
      "Smart Irrigocopter explores pairing quadcopter hardware with IoT workflows for precision irrigation.",
      "The project received Best Model recognition from the Department of Physics and Nanotechnology at SRM Institute of Science and Technology on 21 April 2025, and continues under my SRM UROP undergraduate research alongside blockchain-enabled data management work.",
    ],
    timeframe: "Apr 2025 – Present",
    accent: "sunflower",
    stack: ["UAV / Quadcopter Hardware", "IoT", "Precision Irrigation"],
    highlights: [
      "Best Model recognition — Department of Physics and Nanotechnology, SRM (21 April 2025).",
      "Continued as an active SRM UROP research project (Sep 2025–Present).",
    ],
    recognition: "Best Model · 21 April 2025",
    honestyNote:
      "Detailed technical specifications, photos, and experimental data are intentionally omitted until genuine documentation and photographs are added.",
    links: [],
    featured: false,
    diagramType: "irrigocopter",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
