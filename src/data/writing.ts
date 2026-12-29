import { WritingItem } from "./types";

export const writings: WritingItem[] = [
  {
    id: "webhook-go-devto",
    title: "Building a Reliable Webhook Delivery Service in Go",
    publication: "DEV.to",
    date: "28 December 2026",
    readTime: "8 min read",
    summary:
      "How to build a fault-tolerant webhook system using Go and PostgreSQL as both persistent store and queue — covering idempotency, worker lease recovery, SSRF and DNS-rebinding defenses, and subprocess crash testing.",
    tags: ["Go", "PostgreSQL", "Backend", "Reliability"],
    url: "https://dev.to/vysakh/building-a-reliable-webhook-delivery-service-in-go-1cfc",
  },
];
