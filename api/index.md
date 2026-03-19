# API Reference

MXHook provides a REST API for managing domains, routes, messages, and the dead letter queue.

## Base URL

```
http://localhost:8080
```

## Authentication

All endpoints (except `/health` and `/openapi.yaml`) require an API key when one is configured:

```
X-API-Key: your-api-key
```

See [Authentication](/api/authentication) for details.

## Endpoints

### Domains

| Method | Path | Description |
|--------|------|-------------|
| <span class="api-method get">GET</span> | `/domains` | [List domains](/api/domains#list-domains) |
| <span class="api-method post">POST</span> | `/domains` | [Create domain](/api/domains#create-domain) |
| <span class="api-method delete">DELETE</span> | `/domains/{id}` | [Delete domain](/api/domains#delete-domain) |

### Routes

| Method | Path | Description |
|--------|------|-------------|
| <span class="api-method get">GET</span> | `/routes` | [List routes](/api/routes#list-routes) |
| <span class="api-method post">POST</span> | `/routes` | [Create route](/api/routes#create-route) |
| <span class="api-method delete">DELETE</span> | `/routes/{id}` | [Delete route](/api/routes#delete-route) |

### Messages

| Method | Path | Description |
|--------|------|-------------|
| <span class="api-method get">GET</span> | `/messages` | [List messages](/api/messages#list-messages) |
| <span class="api-method get">GET</span> | `/messages/{id}` | [Get message](/api/messages#get-message) |

### Dead Letter Queue

| Method | Path | Description |
|--------|------|-------------|
| <span class="api-method get">GET</span> | `/dlq` | [List DLQ entries](/api/dlq#list-dlq-entries) |
| <span class="api-method delete">DELETE</span> | `/dlq/{id}` | [Remove DLQ entry](/api/dlq#remove-dlq-entry) |

### Replay

| Method | Path | Description |
|--------|------|-------------|
| <span class="api-method post">POST</span> | `/replay/{id}` | [Replay message](/api/replay#replay-message) |

### System

| Method | Path | Description |
|--------|------|-------------|
| <span class="api-method get">GET</span> | `/health` | Health check (no auth required) |
| <span class="api-method get">GET</span> | `/openapi.yaml` | OpenAPI 3.1 specification (no auth required) |

## Error Format

All errors return a JSON object:

```json
{
  "error": "description of what went wrong"
}
```

## OpenAPI Specification

The full OpenAPI 3.1 spec is available at `/openapi.yaml` on any running MXHook instance.
