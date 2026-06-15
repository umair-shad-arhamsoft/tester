# Offshore Employee

A marketing website for Offshore Employee, a remote tech talent agency. Built as a
full-stack JavaScript app: a React + Vite frontend served by an Express backend on a
single port.

## Project Overview

- **Frontend**: React (Vite), Wouter routing, TanStack Query, Tailwind + shadcn/ui.
  Pages live in `client/src/pages/` (Home, About, Contact, Join Us, Hire Talent, plus
  composable section components). Shared header in `client/src/components/`.
- **Backend**: Express in `server/` (`index.ts` bootstraps, `routes.ts` registers API
  routes, `storage.ts` is the storage interface). API routes are prefixed with `/api`.
- **Shared**: `shared/schema.ts` holds Drizzle tables and shared Zod schemas reused by
  both client and server.
- **Run**: `npm run dev` (workflow "Start application") serves frontend + backend on
  port 5000.

## Contact form (email)

The Contact page form posts to `POST /api/contact`. Submissions are validated on both
client and server with the shared `contactEnquirySchema`, then emailed via Nodemailer
(`server/contactMailer.ts`). The visible "From" of the email is the person who filled
out the form; the email is delivered to `CONTACT_TO_EMAIL`.

Required environment variables / secrets (the endpoint returns a clear error if any are
missing rather than failing silently):

| Variable           | Required | Description                                              |
| ------------------ | -------- | -------------------------------------------------------- |
| `SMTP_HOST`        | yes      | SMTP server host (e.g. `smtp.gmail.com`)                 |
| `SMTP_PORT`        | yes      | SMTP port (e.g. `587` for TLS, `465` for SSL)            |
| `SMTP_USER`        | yes      | SMTP username / login (also used as the envelope sender) |
| `SMTP_PASS`        | yes      | SMTP password or API key                                 |
| `CONTACT_TO_EMAIL` | yes      | Inbox that receives enquiries                            |
| `SMTP_SECURE`      | no       | `true`/`false`; defaults to `true` for port 465          |

Add these in the Secrets tab. The form validates input and shows in-progress / error
states even before they are configured, but it can only deliver email once they are set.

## User preferences

- Contact form emails should be sent **from the form submitter's own email address**
  (not a fixed from-address), delivered to the `CONTACT_TO_EMAIL` inbox.
