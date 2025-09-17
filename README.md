Smart Finance OCR — Individual + Business Dashboards
An AI-driven finance app featuring two dashboards—Individual and Business—that ingest receipts and documents via OCR, extract amounts/dates/descriptions, and visualize spending, revenue, expenses, and net profit. It integrates Supabase for authentication and storage, supports drag-and-drop uploads, and includes manual transaction entry and export flows.

Features
Dual dashboards: Individual (Money Coming In/Out, leftover, category spending) and Business (Revenue/Expenses, net profit, expense breakdown).

OCR ingestion:

Individual: on-device OCR using Tesseract.js with canvas-based image preprocessing.

Business: server OCR via a local API endpoint at http://localhost:5000/api/ocr for images/PDFs.

Supabase integration: Auth for session-gated access and Storage for uploaded receipts/documents.

Upload UX: drag-and-drop or file picker with progress, alerts, and structured extraction into transactions.

Manual entry: add transactions with amount, description, category, and date in both dashboards.

UI/UX: shadcn/ui-style components, lucide-react icons, animated cards/tabs, and export actions.

Tech stack
React with hooks and react-router navigation.

UI: Button, Card, Input, Label, Tabs, Badge, Progress, Alert components and lucide-react icons.

OCR: Tesseract.js worker (Individual) and local OCR API (Business).

Backend: Supabase Auth and Storage; user profile from user_profiles.

Screens and flows
Individual Dashboard

Summary: Money Coming In, Money Going Out, Money Left Over; labels adapt to user experience level.

Overview: category spending and recent activity.

Receipts: detailed list with badges and signed amounts.

Upload: OCR with preprocessing, stepwise progress, confidence hints.

Reports: export controls for monthly/tax reports (stubs).

Business Dashboard

Summary: Revenue, Expenses, Net Profit with trend badges.

Overview: expense breakdown and business health.

Transactions: latest business entries.

Upload: OCR via local API, supports PNG/JPG/PDF, stored in Supabase.

Team: invite placeholder.

Project structure (high level)
IndividualDashboard: Tesseract.js OCR, preprocessing, parsing, UI tabs and analytics cards.

BusinessDashboard: OCR via local API, Supabase Storage paths under business/{userId}/, analytics UI.

lib/supabase: Supabase client for auth/session, profile fetch, and storage uploads.

UI components: shadcn/ui-style primitives imported from "@/components/ui/*".

Setup
Prerequisites

Node.js with a React toolchain (Vite/CRA).

Supabase project with:

Auth enabled.

Storage bucket named receipts.

Table user_profiles with id (UUID, references auth.users), name, experience_level.

For Business OCR: local server exposing POST /api/ocr returning JSON with amount, description, date, category.

Environment variables

Configure Supabase credentials in lib/supabase so auth.getSession(), auth.signOut(), from('user_profiles'), and storage.from('receipts').upload() work.

Configure an env variable for the OCR API URL; development default uses http://localhost:5000/api/ocr.

Install and run

Install dependencies with npm/pnpm/yarn and start the React app.

Run the OCR server for the Business Upload tab.

Sign in via Supabase Auth to access personalized dashboards and upload features.

Usage notes
Individual OCR: accepts PNG/JPG; preprocessing resizes to max width 1200 and applies contrast/brightness before recognition.

Business OCR: accepts PNG/JPG/PDF; files are stored in Supabase then posted to the OCR API.

Parsed fields: amount (negative for expenses), date, description, category via simple heuristics.

Manual entry: amount and description are required; type inferred from amount sign.

Data model expectations
user_profiles: id, name, experience_level; looked up by session.user.id for greetings and terminology adjustments.

Storage: receipts bucket with per-user paths {userId}/{filename} and business/{userId}/{filename}.

Security and policies
Enable RLS for Storage and tables; restrict paths and rows by auth.uid().

Validate file types/sizes on client and server; provide clear error alerts.

Roadmap
Add confirmation UI for OCR suggestions before inserting transactions.

Centralize OCR preprocessing/parsing utilities and add unit tests for regex/date parsing.

Externalize OCR API URL/constants and add i18n for labels/messages.

Implement report generation and team invitations with roles