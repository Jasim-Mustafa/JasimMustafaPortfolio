# Collection Index Reference

This document tracks the primary query-oriented indexes defined in the phase-04 model layer.

## Content collections

- `profiles`: `updatedAt`
- `experiences`: `order`, `featured + order`, `startDate`
- `skills`: `category + order`, `featured + order`, `category + name` unique
- `projects`: `slug` unique, `featured + order`, `status + order`, `category + order`
- `services`: `order`, `featured + order`
- `testimonials`: `featured + order`, `order`
- `contact_messages`: `status + createdAt`, `email + createdAt`, `source + createdAt`

## Operational collections

- `ai_sessions`: `sessionId` unique, `status + updatedAt`, `clientFingerprint + createdAt`, `mode + createdAt`
- `ai_messages`: `sessionId + createdAt`, `sessionId + sequence` unique, `role + createdAt`
- `workflow_runs`: `sessionId + createdAt`, `workflowType + createdAt`, `status + createdAt`
- `tool_executions`: `workflowRunId + createdAt`, `toolName + createdAt`, `status + createdAt`