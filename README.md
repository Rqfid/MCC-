# MCC V1 — Master Cooking Control

Responsive web prototype for production holding-time monitoring and HT Stock movement.

## Included in this prototype
- Demo login screen (not production authentication)
- Operations dashboard
- Production HT records with Batch / Individual method, countdown, expiring and expired states
- Product catalog demo
- HT Stock IN records, stock list, distribution request and demo MIC approval
- Browser-local persistence using localStorage
- Responsive layout for mobile, desktop and kitchen display browsers

## Important limitations
This is a UI/interaction prototype. It does **not** yet use a server database, secure authentication, server-authoritative timestamps, real role permissions, multi-tenant isolation, split stock lots, or official SOP approval. Do not use it to make food-safety decisions or run live store operations. Holding times are editable demo values and must be replaced with approved SOP-controlled values before operational use.

## Run locally
```bash
npm install
npm run dev
```
