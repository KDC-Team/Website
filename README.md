# kdcteam.com — v2

A redesigned version of the Kachroo Design Consultants website, built around the November 2026 studio photoshoot. The original site in `../Website` is untouched.

Next.js (App Router), Tailwind CSS v4, TypeScript. Public pages are statically generated and refreshed on demand when content is saved in the admin portal.

```bash
npm run dev -- -p 3001   # http://localhost:3001
npm run build
```

## Pages

`/` · `/work` · `/work/[sector]` · `/work/[sector]/[project]` · `/services` · `/studio` · `/careers` · `/contact` · `/admin` (private)

## Admin portal

`/admin` lets the client manage, without touching code:

- **Enquiries**: every message sent from the Contact page, newest first. Open one to read it (marks it read), reply by email or phone, mark it replied, or delete it. New ones show as a count in the admin menu and on the dashboard.
- **Gallery**: the "Life at KDC" photos on the Studio page. Add, caption, describe, resize, reorder and remove.
- **Projects**: add, edit and delete projects, with a cover photo, extra photos, sector, location, area, description, and whether they're featured on the homepage (the first five featured projects fill "Selected work").

Saving publishes immediately: the affected pages are regenerated on the next request.

### Setting up the login

```bash
npm run admin:setup
```

It asks for a username and password (12+ characters) and prints `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, `ADMIN_SESSION_SECRET` and `DATA_ENCRYPTION_KEY`. Put them in `.env.local` for local use, or in the host's environment settings in production. Until all three are set, the portal stays locked. `.env.local` currently holds a **local test login only**; replace it.

### Security

- Password stored only as a salted scrypt hash; compared in constant time.
- Session: HMAC-signed, `HttpOnly`, `Secure`, `SameSite=Strict` cookie, 8-hour expiry. Changing `ADMIN_SESSION_SECRET` signs everyone out.
- Five failed sign-ins from one address lock it out for 15 minutes (per server instance), plus a delay on every failure.
- Every admin page, server action and the upload API re-checks the session; middleware is only the first gate.
- Uploads must be same-origin, are capped at 4 MB, and are re-encoded server-side (strips EXIF/GPS, rejects non-images). Saved image URLs are restricted to the site's own storage.
- `/admin` is `noindex`, disallowed in `robots.txt`, not cacheable and can't be framed.
- Contact enquiries (personal data) are stored one file per enquiry. On Vercel Blob, whose files are public by URL, each is AES-256-GCM encrypted with `DATA_ENCRYPTION_KEY` under a random name; without that key nothing is stored and the form asks visitors to email instead. Never change or lose the key: existing enquiries can only be read with it.
- The Contact form ignores bots (hidden trap field, minimum time on page) and accepts at most five enquiries per address per 10 minutes.

### Where content is stored

`src/lib/store.ts` picks a backend automatically:

| Environment | Content (JSON) | Photos |
|---|---|---|
| `BLOB_READ_WRITE_TOKEN` set (Vercel) | Vercel Blob, `content/*.json`; enquiries encrypted in `records/enquiries/` | Vercel Blob, `uploads/…` |
| Otherwise (local / own server) | `storage/content/*.json`; enquiries in `storage/records/enquiries/` | `storage/uploads/…`, served at `/media/…` |

Every save also writes a timestamped copy to `content/history/`, so earlier versions can be restored by hand. Until the first save, the site uses the starting data in `src/content/site.ts` (`seedProjects`, `seedGallery`).

**On Vercel:** create a Blob store (Storage → Blob, public access) and connect it to the project; that sets `BLOB_READ_WRITE_TOKEN`. Then add the three `ADMIN_*` variables and `DATA_ENCRYPTION_KEY`, and redeploy. Vercel's filesystem is read-only, so the Blob store is required there.

**On your own server:** run `next start` on a machine with a persistent disk and back up `storage/` (or set `CONTENT_DIR`).

## Where things live

| Path | What |
|---|---|
| `src/content/site.ts` | Company details, sectors, starting projects and gallery, stats, services, team, and `office` (studio photos with alt text). |
| `src/content/register.ts` | Full project register by sector. |
| `src/lib/content.ts` | Reading, caching and validating admin-managed content. |
| `src/lib/auth.ts`, `src/lib/session.ts`, `src/middleware.ts` | Admin sign-in and session checks. |
| `src/app/admin/` | Admin portal screens and server actions. |
| `src/components/ui.tsx` | Buttons, links, section heads, `PageHero`, `ProjectCard`, `RegisterTable`, `CtaBand`. |
| `src/components/gallery.tsx` | Photo grid with keyboard-navigable lightbox. |
| `public/images/office/` | Studio photos, resized to 2400px. |
| `originals/` | Full-resolution shoot originals. Not served, not committed. |

## Design system

- **Type:** Instrument Serif (display, italics for emphasis) + Inter Tight (text).
- **Colour:** warm stone paper, deep ink, KDC blue accent. Tokens in `src/app/globals.css`.
- **Motion:** `data-reveal` fades in; `data-reveal="mask"` unmasks images. Both respect `prefers-reduced-motion`.

## Open items

- Careers applications still open the visitor's email app (`mailto:`).
- New enquiries are not emailed to the studio; they are flagged in the admin portal (count in the menu and on the dashboard).

- Older project images are 1280px renders; replace them from the admin portal as photography arrives.
