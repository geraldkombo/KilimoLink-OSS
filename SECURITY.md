# Security policy and secret handling

## If you find a leaked key in this repo: assume it is compromised

A secret that reaches a remote is compromised the moment it lands. Automated
scanners harvest public commits within seconds. Deleting the value from HEAD
stops new exposure but does **not** un-leak it - rotation is mandatory.

### Known exposure being remediated (2026-12-06)

- A DeepSeek-format API key (`sk-...`, 35 chars) was committed in legacy
  archive documentation (two archived prompt/deployment guides). The values have been
  redacted from HEAD. **The owner must revoke/delete that key at
  platform.deepseek.com and issue a new one** - nobody else can do this
  step, and the old key must be treated as public forever.
- `kilimolink/backend/.env.example` contained a real-looking `JWT_SECRET`
  value. It has been replaced with an explicit placeholder. **If that value
  was ever used in a real deployment environment, rotate it there too**
  (set a new long random `JWT_SECRET` in the production env and restart;
  existing sessions will require re-login).
- `kilimolink/web/.env.production` was tracked in git. It only held the
  public `VITE_API_BASE_URL`, and CI now sets that value itself, so the
  file has been untracked. Keep real `.env*` files out of git entirely.

### Rotation checklist (owner actions, in order)

1. DeepSeek: log in at platform.deepseek.com, delete/revoke the exposed key,
   check usage logs for abuse, create a new key, store it only in the
   backend deployment environment (never in code, docs, or prompts).
2. Rotate `JWT_SECRET` in every real environment (see above).
3. GitHub: Settings -> Code security -> enable secret scanning and push
   protection; review any alerts and dismiss only true placeholders.
4. Re-check git history after rotation (a history purge is a follow-up,
   not a substitute for rotation).

## Rules for this repo

- Never commit `.env`, `.env.production`, `*.pem`, `*.key`, or credential
  JSON. `.env.example` files may only contain placeholder values.
- Archive/prompt/context documents are treated as sensitive: review them
  for keys before committing. Keys belong in environment variables or a
  secret manager, never in Markdown.
- Client-side demo constants (demo tokens, storage key names) are public
  by design - the backend must never accept them as real credentials.
- `VITE_*` variables are shipped in the browser bundle. Never put a
  server secret in a `VITE_*` variable.

## License note

This repository is MIT-licensed (see [LICENSE](LICENSE)), so the code may be
used, copied, and modified under those terms. The license governs rights in
the code; it does not protect secrets, personal data, or third-party data
sources, which must never be committed (see rules above).

## Reporting

Report suspected leaks privately to the repository owner via GitHub
private vulnerability reporting (Security tab) rather than a public issue.
Do not paste live keys into issues, pull requests, or chat.
