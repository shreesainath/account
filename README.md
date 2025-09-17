Smart Finance OCR — Individual + Business Dashboards
An AI-driven finance app featuring two dashboards—Individual and Business—that ingest receipts and documents via OCR, extract amounts/dates/descriptions, and visualize spending, revenue, expenses, and net profit. It integrates Supabase for authentication and storage, supports drag-and-drop uploads, manual entry, exports, and sends weekly/monthly email summaries with a monthly reminder to prepare GST or other financial filings.

Features
Dual dashboards

Individual: Money Coming In/Out, “Money Left Over,” category spending, recent activity.

Business: Revenue/Expenses, Net Profit, expense breakdown, transactions, team placeholder.

OCR ingestion

Individual: on‑device OCR via Tesseract.js with canvas preprocessing for clarity.

Business: server OCR via a local API endpoint (images/PDFs).

Supabase integration: Auth (session-gated access) and Storage (receipts/documents).

Upload UX: drag‑and‑drop or file picker, staged progress, success/error alerts, structured extraction.

Manual entry: add transactions with amount, description, category, and date.

Get Email Updates:

Weekly or monthly email summaries written in simple language.

Monthly reminder to prepare GST returns or other monthly financial filings, so deadlines aren’t missed.

UI/UX: shadcn/ui‑style components, lucide‑react icons, animated cards/tabs, and export actions.

Tech stack
Frontend: React (hooks), react‑router navigation, shadcn/ui‑style components, lucide‑react icons.

OCR: Tesseract.js worker (Individual), local OCR API (Business).

Backend services: Supabase Auth and Storage; user profile from user_profiles.

Screens and flows
Individual Dashboard

Summary cards: Money Coming In, Money Going Out, Money Left Over; labels adapt to experience level.

Overview: category spending bars and recent activity.

Receipts: full transaction list with badges and signed amounts.

Upload: OCR with preprocessing, progress, and confidence messaging.

Reports: export controls for monthly/tax reports.

Business Dashboard

Summary: Revenue, Expenses, Net Profit with trend badges.

Overview: expense breakdown and business health.

Transactions: latest business entries.

Upload: OCR via local API, supports PNG/JPG/PDF, stored in Supabase.

Team: invite placeholder.

Email Updates

Choose weekly or monthly email summaries with key totals and top categories.

Automatic monthly reminder for GST or other monthly filings to reduce last‑minute issues.

Project structure (high level)
IndividualDashboard: Tesseract.js OCR, image preprocessing, text parsing, tabs and analytics cards.

BusinessDashboard: OCR via local API, Supabase Storage, analytics UI.

lib/supabase: Supabase client for auth/session, profile fetch, and storage uploads.

UI components: Button, Card, Input, Label, Tabs, Badge, Progress, Alert.

Setup
Prerequisites

Node.js and a React toolchain (Vite/CRA).

Supabase project with:

Auth enabled.

Storage bucket named receipts.

Table user_profiles with id (UUID references auth.users), name, experience_level.

For Business OCR: local server exposing POST /api/ocr returning JSON { amount, description, date, category }.

For Email Updates: an SMTP or email service and a scheduled job runner (cron/worker) to send weekly/monthly summaries and the monthly GST reminder.

Environment variables

Supabase credentials for Auth and Storage.

OCR API URL for Business uploads (default to http://localhost:5000/api/ocr in development).

Email service credentials (SMTP or provider API key) and sender address.

App base URL for links in emails.

Install and run

Install dependencies and start the React app using the chosen toolchain.

Run the OCR server for the Business Upload tab.

Configure and run the scheduler/worker for weekly/monthly email summaries and the GST reminder.

Sign in via Supabase Auth to access uploads and personalized dashboards.

Usage notes
Individual OCR: PNG/JPG up to 10 MB; preprocessing resizes to max width 1200 and applies contrast/brightness before recognition.

Business OCR: PNG/JPG/PDF up to 10 MB; files stored in Supabase then posted to the OCR API.

Parsed fields: amount (negative for expenses), date, description, category via simple heuristics.

Manual entry: amount and description required; transaction type inferred from amount sign.

Email Updates: enable weekly or monthly cadence; GST reminder is sent monthly.

Data model expectations
user_profiles: id, name, experience_level for personalization and terminology.

Storage: receipts bucket with per‑user paths {userId}/{filename} and business/{userId}/{filename}.

Email preferences: a user-level setting to store frequency (weekly/monthly) and opt‑in/opt‑out state.

Email logs (optional): store last sent timestamp and delivery status for audits.

Security and policies
Enable RLS for tables and Storage; restrict access by auth.uid().

Validate file types and sizes on both client and server.

Protect email endpoints and scheduler with proper auth and rate limits.

Roadmap
Confirm/approve OCR suggestions before inserting transactions.

Centralize OCR preprocessing/parsing utilities and add unit tests.

Internationalization for emails and UI; configurable tax/filing reminders beyond GST.

Full report generation (PDF/CSV) and team roles/permissions.