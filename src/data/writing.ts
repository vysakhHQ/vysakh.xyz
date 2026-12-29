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
  {
    id: "uav-traffic-medium",
    title: "Building a UAV Traffic Monitoring System Using YOLOv8 and Computer Vision",
    publication: "Medium",
    summary:
      "Explains the design of a real-time YOLOv8 and OpenCV pipeline that processes video frames to detect vehicles, count categories, and estimate traffic density.",
    tags: ["YOLOv8", "OpenCV", "Computer Vision", "Python"],
    url: "https://medium.com/@vysakhmethalayil/building-a-uav-traffic-monitoring-system-using-yolov8-and-computer-vision-84fb95e13045",
  },
];
