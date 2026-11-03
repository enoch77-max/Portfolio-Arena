# Rymthos Dev API Documentation

Welcome to the automated discovery and developer documentation for **Rymthos Dev**.

- **API Catalog (RFC 9727)**: `https://rymthos.dev/.well-known/api-catalog`
- **OpenAPI 3.1 Specification**: `https://rymthos.dev/api/openapi.json`
- **System Health Endpoint**: `https://rymthos.dev/api/health`

---

## 1. Lead Intake & Project Inquiry API

**Endpoint**: `POST https://rymthos.dev/api/lead-pipeline`

### Request Body (JSON)
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "type": "Full-Stack Web App",
  "budget": "$999 (Scale Plan)",
  "message": "Building a custom SaaS platform in React and Supabase.",
  "source": "api"
}
```

### Health Endpoint
`GET https://rymthos.dev/api/lead-pipeline/health` returns `{"status": "ok", "service": "lead-pipeline"}`.

---

## 2. Website Diagnostic & UI/UX Audit API

**Endpoint**: `POST https://rymthos.dev/api/web-audit`

### Request Body (JSON)
```json
{
  "url": "https://example.com",
  "locale": "en"
}
```

### Health Endpoint
`GET https://rymthos.dev/api/web-audit/health` returns `{"status": "ok", "service": "web-audit"}`.

---

## Contact & Founder
- **Founder**: Md. Billal Hossain
- **Email**: contact@rymthos.dev
- **WhatsApp**: +880 1400 788 738
- **Website**: https://rymthos.dev
