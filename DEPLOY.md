# Deploying A3 Associates on Vercel

This is a **full-stack Next.js 15 app** (server rendering + API routes + NextAuth
admin login + Prisma/Postgres). Vercel runs it natively — no custom server, no
PM2, no Nginx. Every push to `main` deploys automatically once the project is
connected.

The database (Neon Postgres) is already provisioned and migrated. On Vercel you
reuse the same connection strings that are in your local `.env`.

---

## 0. What you need before starting

Collect these values (the DB ones are the same as your local `.env`):

| Variable | What it is | Where to get it |
|---|---|---|
| `DATABASE_URL` | Pooled Neon connection (PgBouncer) | Copy from local `.env` |
| `DIRECT_URL` | Direct Neon connection (migrations) | Copy from local `.env` |
| `AUTH_SECRET` | Session signing key | Generate: `npx auth secret` or `openssl rand -base64 32` |
| `AUTH_URL` | Canonical site URL (optional) | `https://yourdomain.com` — see note below |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | First admin login (seed only) | You choose (password ≥ 12 chars) |

> `trustHost: true` is set in `auth.config.ts`, so Auth.js resolves the callback
> URL from the request and admin login works on Vercel without `AUTH_URL`. Once
> you attach a custom domain, set `AUTH_URL` to it so redirects use the canonical
> address. `NODE_ENV` is set by Vercel automatically — don't add it yourself.

---

## 1. Import the project

Vercel → **Add New… → Project** → import the GitHub repo
`chaudhryasadusman0987-spec/a3-associates`. Vercel auto-detects Next.js.

Build settings are already in **`vercel.json`**:
- **Build Command:** `prisma migrate deploy && next build` — applies any pending
  DB migrations, then builds. `prisma generate` runs automatically via the
  `postinstall` script.
- **Framework:** Next.js (output handled by Vercel — no `standalone` needed).

Leave Install/Output commands at their defaults.

---

## 2. Set environment variables

Project → **Settings → Environment Variables**. Add each variable from section 0
for the **Production** (and **Preview**, if you want preview deploys to work)
environments:

- `DATABASE_URL`, `DIRECT_URL`, `AUTH_SECRET`
- `AUTH_URL` (optional; set after attaching the domain)

> If the Neon database was provisioned through the **Vercel Marketplace**, the
> `DATABASE_URL` / `DIRECT_URL` may already be linked into the project under the
> Storage tab — check there before pasting them by hand.

---

## 3. Deploy

Trigger the first deploy (the import does this automatically, or push to `main`).
The build runs `prisma migrate deploy` against Neon, then `next build`. When it
finishes you get a `*.vercel.app` URL.

---

## 4. Create the first admin user

`admin:create` is an **interactive local script** — it isn't part of the Vercel
build. Run it once from your machine against the same Neon database:

```bash
npm run admin:create      # prompts for email + password, writes to Neon
```

(It uses the `DATABASE_URL` in your local `.env`, which points at the same DB
Vercel uses, so the admin you create works on the live site.)

Alternatively, set `ADMIN_EMAIL` / `ADMIN_PASSWORD` locally and run
`npm run db:seed`, which seeds content **and** the initial admin.

---

## 5. Attach the custom domain

Project → **Settings → Domains** → add `yourdomain.com` (and `www`). Vercel shows
the DNS records to set at your registrar:

- Apex `@` → Vercel's A record (or `ALIAS`/`ANAME` to `cname.vercel-dns.com`)
- `www` → `CNAME` to `cname.vercel-dns.com`

SSL is issued automatically once DNS resolves. Then set `AUTH_URL` (section 2) to
the canonical domain and redeploy.

---

## Redeploys

Just `git push` to `main` — Vercel rebuilds and redeploys automatically, running
`prisma migrate deploy` each time so new migrations apply on deploy. Use the
**Deployments** tab to roll back to any previous build instantly.

---

## Sanity checklist after going live

- [ ] The `*.vercel.app` (or custom domain) URL loads with a valid padlock (SSL)
- [ ] `/products` shows product cards **with images**
- [ ] `/admin/login` → you can log in with the admin you created
- [ ] In admin, editing a product / its **Image URL** updates the public page
- [ ] The contact form submits and appears under admin → Submissions
- [ ] `www` and the bare domain both resolve (if a custom domain is attached)

> Note: a free Neon database auto-suspends when idle; the first request after a
> quiet period (or a build's `migrate deploy`) can be slow or briefly fail with a
> "DB unreachable" error — just retry. Consider a paid Neon tier if cold starts
> matter for production traffic.
