---
layout: home

hero:
  name: MXHook
  text: Inbound Email Webhooks
  tagline: Open-source SMTP server that receives email and delivers structured JSON to your application.
  actions:
    - theme: brand
      text: Get Started
      link: /guide/quick-start
    - theme: alt
      text: API Reference
      link: /api/
    - theme: alt
      text: GitHub
      link: https://github.com/mxhook/mxhook

features:
  - icon: 📬
    title: Receive Email via SMTP
    details: Point your MX records at MXHook and receive email on any domain you own. Full RFC 5321 compliance.
  - icon: 🔀
    title: Smart Routing
    details: Route emails by exact address, wildcard patterns, or plus-addressing. Enterprise regex and header matching available.
  - icon: 🪝
    title: Webhook Delivery
    details: Parsed emails delivered as structured JSON to your endpoints with exponential backoff retries and HMAC signing.
  - icon: 📎
    title: Attachment Support
    details: Attachments are parsed and included in webhook payloads with metadata. Raw .eml files stored for compliance.
  - icon: 🔁
    title: Retry & Replay
    details: Failed deliveries retry automatically. Dead letter queue captures failures. Replay any message on demand.
  - icon: 🛡️
    title: Self-Hosted
    details: Run on your infrastructure. Docker, binary, or Kubernetes. Your data never leaves your network.
---
