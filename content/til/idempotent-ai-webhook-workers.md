---
title: "Designing Idempotent AI Webhook Pipelines"
summary: "How to prevent duplicate LLM calls and double-processed CRM updates when external webhooks retry under timeout pressure."
category: "ai-automation"
tags:
  - AI
  - Webhooks
  - Queues
  - Reliability
difficulty: "intermediate"
date: "2026-02-08T14:00:00.000Z"
featured: false
isPublished: true
codeFilename: "webhook-handler.ts"
codeLanguage: "typescript"
codeSnippet: |
  export async function handleInboundEvent(eventId: string, payload: unknown) {
    // 1. Acquire idempotency lock before enqueueing
    const inserted = await db.webhookEvents.insertIfAbsent({
      eventId,
      status: "queued",
      receivedAt: new Date(),
    });

    if (!inserted) {
      return { deduplicated: true };
    }

    // 2. Return HTTP 202 fast; run LLM triage asynchronously in worker
    await queue.enqueue("ai-triage", { eventId, payload });
    return { accepted: true };
  }
resources: []
---

### Why Sync LLM Calls Break Webhooks

Most webhook providers (helpdesks, payment gateways, CRMs) time out after **3–10 seconds** and automatically retry delivery. Calling an LLM synchronously inside the webhook HTTP handler causes retries, duplicate tickets, and wasted token spend.

### Reliable Pattern

1. Verify the webhook signature immediately.
2. Persist the upstream `event_id` with a `UNIQUE` constraint in MySQL/PostgreSQL.
3. Push the job to a background queue and return `202 Accepted` in under 100ms.
4. Validate LLM responses with a strict JSON schema before mutating business records.
