# Aaland Client Portal — December 4, 2026 migration and follow-up

## Scope and cutover
Production remains the existing Aaland website and portal, not a separate deployment. The original Pro project served as the rollback source until the owner removed it on December 4, 2026. The retained pre-cutover dump is now the recovery source for the original database. The new business-owned Free project is the production target. Aaland Ledger, Mahaku and Woven Ties are outside this change. No new paid resources were requested or provisioned.

- A dated local PostgreSQL 18.7 logical dump of the original portal was created and verified; restore and migration-history checks passed. Keep the original dump securely. On December 4 the owner created a separate post-cutover logical backup, `aaland-client-portal-free-verified.dump`, using PostgreSQL 18.7. The PowerShell screenshot confirmed pg_dump exit code 0, pg_restore --list exit code 0 and a 481,051-byte file. This establishes archive creation and readable table of contents, not a full restore. Do not commit database dumps, secrets or client data.
- The production Supabase URL and publishable key were manually updated in Vercel for all environments and the site redeployed. Live Auth and signed Storage requests confirmed the new project. Vercel connector access was unavailable, so independent inspection of all environment/deployment dependencies was not possible.
- Administrator Auth ID and existing admin linkage were preserved. The primary email was corrected to the approved business address; Google identity and admin allow-list remained intact.
- The production Site URL, redirect allow-list and Google OAuth callback were corrected. The original callback may be removed after retirement and dependency review.
- New dedicated Resend authentication subdomain verified with DKIM and sending CNAME records. Sending enabled; receiving disabled. Supabase custom SMTP was configured using a domain-restricted sending key; the existing website notification integration remains separate. No secret values belong in GitHub.
- Default privileged Supabase secret key was replaced with a dedicated maintenance key and deleted. The publishable key was preserved; production administrator sign-in worked after rotation.

## December 4 QA evidence
- 34/34 database authorization assertions passed, including client isolation, access gating, inactive clients, private Storage paths and attachment metadata. Transactional QA fixtures were rolled back. Public tables and private invitation table have RLS; four private Storage policies remain.
- Security hardening revoked direct EXECUTE on the platform RLS event-trigger function from PUBLIC, anon, authenticated and service_role. The remaining advisor warning concerns leaked password protection; the portal currently uses passwordless Auth. No paid upgrade was requested. The exact recorded SQL is tracked, including the prior historical no-op, for 13 remote migration entries.
- Production administrator Google and email sign-in passed. External approved test client signed in using email; separate admin/client browser views worked.
- Anonymous access request saved, administrator notification delivered (Gmail initially placed it in spam), administrator approved, approval email sent, and test client authenticated.
- A two-JPEG request completed with two matching attachment records and two private objects. Both images opened using signed URLs from administrator and client sessions. The HEIC attempt failed as detailed below; successful JPEG QA does not imply all formats passed.
- All test files were removed via Storage dashboard, including empty-folder placeholders. Temporary test client, request, access request, attachment rows and test Auth identity/sessions were removed. Final counts: one original administrator and Auth user, zero clients, requests, access requests, attachments, status history, notes, work logs, test sessions or Storage objects. Private bucket and its four policies preserved.
- Browser sign-out did not reliably clear one failed draft. Incognito enabled a fresh successful test. No application behavior changes were made during migration QA.

## Remaining operational gates
- [x] Create a fresh post-cutover logical backup of the new Free project; retain the original pre-cutover dump separately. Archive creation and listing passed on December 4.
- [ ] Securely retain both archives, verify encrypted off-site copies, and test recovery in an isolated environment.
- [ ] Confirm no current deployment, local environment, scheduled job, or integration still uses the original Pro project. Owner manually verified current Vercel variables; historical deployments and local copies may still reference it.
- [x] Owner removed the original portal from the Pro organization on December 4. The organization project listing subsequently contained only Aaland Ledger and Mahaku staging; the new Free portal remained ACTIVE_HEALTHY. Direct lookup of the original returned permission denied after removal. Owner confirmed the live administrator dashboard opens after retirement on December 4; no pending access or service requests were visible.
- [ ] Review billing separately; deletion does not settle existing invoices or necessarily cancel an organization subscription.
- [ ] Confirm off-site database and Storage backup cadence and run a synthetic recovery before relying on it for client data.
- [ ] Verify preview/local environments and Safari file opening as appropriate. Rejection path was covered by database tests; live rejection email not rerun.

## Development backlog — before onboarding real clients
### Upload and draft recovery (high priority)
- [ ] Append files selected in separate picker actions; currently a second selection replaces existing files. Preserve existing items, de-duplicate deliberately, and enforce the aggregate count/size rules.
- [ ] Support individual file removal/replacement before submission and safe replacement after an incomplete upload; reconcile expected attachment count and deterministic paths without duplicate requests or orphaned objects.
- [ ] Fix HEIC/HEIF MIME handling. Windows Chrome sent a HEIC file as application/octet-stream, correctly rejected by the bucket (InvalidMimeType). Normalize recognized file types with appropriate validation; do not allow generic octet-stream or loosen bucket policies.
- [ ] Allow recovery/editing after unsuccessful upload, with explicit Cancel/Discard Draft and safe server-side cleanup; avoid trapping clients in a locked draft.
- [ ] Verify draft clearing at sign-out, completion, cancellation and expiry; test IndexedDB with real browser sessions and reloads.
- [ ] Show actionable upload error messages (unsupported type, failed network, permissions, limits) without exposing internal details. Test multiple selection, sequential additions, mixed types, partial failures and retries.

### Authentication and administration
- [ ] Offer six-digit email OTP instead of magic links; retain Google sign-in and approved-client security.
- [ ] Improve login redirect speed and onboarding experience.
- [ ] Add dedicated client management: manually add, edit and deactivate clients; manage websites and services without bypassing authorization.
- [ ] Customize authentication email branding; review spam placement and monitor notification delivery.
- [ ] Add service-request notifications; monitor incomplete uploads and keep billing integration/formal retention as separate owner decisions.

### Infrastructure and maintenance
- [ ] Migrate website transactional emails to the business Resend account after a sender-domain and dependency review. Keep current working keys until the replacement is verified; review old domains and keys.
- [ ] Review old Google Cloud projects and OAuth callbacks/credentials before cleanup.
- [ ] Rename the Vercel project to reflect the business, after reviewing integrations.
- [ ] Resolve Vercel connector access; inspect historical deployments and unused environment variables.
- [ ] Review legacy Supabase API key retirement and avoid introducing privileged keys in the browser.
- [ ] Maintain Free-plan logical database backups and separate private Storage backups. Increase cadence when real client data arrives.

No real client identifiers, file contents, credentials or signed URLs are included in this public repository record.
