# Hourly now.ai operations report

This private-repository project is designed to run on GitHub-hosted Ubuntu at **17 minutes past each UTC hour** (22:47 IST, then hourly). Your Linux desktop does not need to remain on. It also supports manual execution from the Actions tab.

## Required approval and dashboard configuration

The repository does not contain the now.ai dashboard DOM or company authentication documentation. No selectors or login flow have been guessed. The extractor exits without sending a report until the required selectors and approved authentication state are configured. It never fills credentials or interacts with a login, SSO, or MFA screen.

Ask the authorized now.ai/company administrator to approve cloud runner access and provide a supported authentication method. This implementation accepts an administrator-approved Playwright storage state passed as a GitHub Secret. If company policy does not allow session state on GitHub-hosted runners, stop and use a company-approved integration or runner instead. Do not export personal or unapproved credentials.

In the private repository's **Settings → Secrets and variables → Actions**:

1. Add Variables: `NOWAI_URL`, `SELECTOR_PENDING`, `SELECTOR_NEW`, `SELECTOR_IN_PROGRESS`, and `SELECTOR_RESOLVED`.
2. Optionally add `SELECTOR_OTHER_METRICS_JSON`, a JSON object mapping metric names to inspected CSS selectors, for example `{"SLA at risk":"[data-testid='sla-risk']"}`.
3. Add Secrets: `NOWAI_STORAGE_STATE_JSON` (only if approved) and `GOOGLE_CHAT_WEBHOOK_URL` for an approved incoming webhook in the selected Chat space.
4. Inspect the dashboard with an approved account and browser developer tools. Configure stable visible selectors; each configured selector must match exactly one element. Do not put ticket data, employee information, screenshots, or credentials in this repository.

Google Chat incoming webhooks post into a space and cannot address a private group DM. Confirm the target space and webhook are approved. Pass the storage state directly into GitHub Secrets using the approved company process; do not create or commit a session file. Rotate or revoke it through that process when it expires.

## Report, comparison, and delivery behavior

The timestamp is rendered in IST. Missing additional metrics are represented as “No other metrics configured”; selector failures stop the report rather than sending fabricated data. Previous pending is `N/A` until an approved durable comparison store is added; `PREVIOUS_PENDING` can be supplied by an externally managed source. This starter does not persist ticket data.

The webhook response must succeed for delivery to be reported. A `429` (explicit rejection) receives one bounded retry. Network timeouts and other ambiguous delivery outcomes are not retried because the webhook may already have accepted the post; this avoids creating duplicate messages. Incoming webhooks do not offer a general idempotency key.

## Local Linux setup

Requires Node.js 20 or newer. Run `npm install`, then `npx playwright install --with-deps chromium`. The project does not load `.env` automatically. Configure environment values in the shell or an untracked local environment file loader. Never save session state in a committed file. Run `npm run report` only after the company approves dashboard access and the Chat destination.

To show the report layout before access is approved, run `npm run demo`. It prints fictional sample metrics locally and makes no dashboard or Chat network calls. Make clear to viewers that the counts are illustrative, not live Flipkart data.

## Deployment status and activation

The workflow file is included, but this scaffold has not been pushed, run, or deployed to a GitHub repository. GitHub repository access and the approved secrets/configuration are not available in this workspace. Before relying on it, configure the values above, manually run the workflow, review its success, and obtain approval before the first real group message. The schedule is `17 * * * *` UTC. GitHub scheduled workflows can start late under load. Authentication failures exit with a sanitized message; notify the authorized administrator through the company's approved channel.
