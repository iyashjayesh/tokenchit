# Security

## Reporting a problem

Please report security problems privately, not in a public issue:

- **GitHub:** [open a private advisory](https://github.com/iyashjayesh/tokenchit/security/advisories/new)
- **Email:** iyashjayesh@gmail.com

Say what you found, how to reproduce it, and what data it exposes. You will get a reply
within three working days. Please give us a reasonable chance to fix it before you disclose it.

In scope: the CLI (`@tokenchit/cli`), the MCP server, the GitHub Action, and tokenchit.app,
including its API.

## If personal data is breached

tokenchit.app holds the personal data listed in the [privacy notice](https://tokenchit.app/privacy):
GitHub handles and account ids, published usage figures, API key hashes, and hashed IPs used
for rate limiting. India's Digital Personal Data Protection Act, 2023 (Section 8(6)) and the
DPDP Rules, 2025 require that a breach of that data be reported to the Data Protection Board
of India and to every affected person. This is the plan for doing that.

A **breach** is any unauthorised access to, or loss, change or disclosure of that data. Examples
are a leaked database URL, a compromised Vercel, Neon or GitHub account, a bug that lets one
user read or write another's row, or a lost laptop with production credentials on it.

### 1. Contain it (as soon as it is known)

- Rotate whatever leaked: the `DATABASE_URL` password in Neon, the GitHub OAuth client secret,
  Vercel tokens, and the Umami credentials.
- If API keys may be exposed, revoke them all: `DELETE FROM api_tokens;`. Users sign in again
  with `tokenchit login`.
- Pause the Vercel project if the hole is still open and cannot be closed quickly.
- Keep the evidence: export the Vercel and Neon logs before they age out, and do not delete
  affected rows.

### 2. Tell the people affected (without delay)

The board holds no email addresses, so tell people where they will see it:

- a pinned GitHub issue and release note in this repository, and
- a banner on tokenchit.app.

Say what happened, when, which data was involved, what has been done about it, what they
should do (for example, `tokenchit login` again to get a new key), and how to contact us. That
is what the Rules ask the notice to include.

### 3. Tell the Data Protection Board of India

- **Straight away:** a first notice with what is known so far.
- **Within 72 hours** of becoming aware: the full report. It covers what happened and how,
  when it was found, which data and how many people, the likely impact, what was done to
  contain it and prevent it happening again, and the notices sent to users.

Use the Board's official reporting channel. Check its website for the current one when it is
needed, as it may change.

### 4. Afterwards

Write a short post-mortem in the GitHub issue: the cause, the fix, and the test that now
covers it. Keep a record of the breach, the timeline and both notices for at least one year.
