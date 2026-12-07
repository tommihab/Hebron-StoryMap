# Shared editor setup

The story stays on GitHub Pages. The shared editor runs on a Cloudflare Worker and stores unpublished drafts and new uploads in a private D1 database. It signs each contributor in through a GitHub App. Contributors need write access to `tommihab/Hebron-StoryMap`. Nothing is published until someone explicitly clicks **Publish to story map** and confirms.

## What is ready

- `cloud/worker.mjs`: authenticated server, shared draft API, private image storage and publication API.
- `cloud/dist/worker.mjs`: generated single-file Worker, ready to paste into the Cloudflare dashboard.
- `cloud/migrations/0001_story.sql`: database schema.
- `cloud/wrangler.toml`: deployment configuration without secrets.
- `cloud/github-app-manifest.json`: GitHub App permissions and callback template.
- `editor/shared.js`: automatic saving, shared refresh, conflict handling and Publish controls.
- `npm run check:shared`: integration tests using SQLite and a simulated GitHub API. These are not a live authentication or deployment test.

## One-time account setup

1. Sign in to Cloudflare and create a Worker named `hebron-shared-editor`. Use its generated `workers.dev` address; no custom domain is needed. Paste the generated single-file Worker into its code editor. Keep the existing GitHub Pages editor available during setup.
2. Create a D1 database named `hebron-shared-drafts`. Run `0001_story.sql` in its console once. Add a D1 binding on the Worker named `DB`, pointing to that database. Do not run the schema again on an existing database.
3. Set the Worker variables `GITHUB_OWNER=tommihab`, `GITHUB_REPO=Hebron-StoryMap`, `GITHUB_BRANCH=main`, and `PUBLIC_STORY_URL=https://tommihab.github.io/Hebron-StoryMap/`.
4. Register a GitHub App on your GitHub account. Homepage: the Worker address. Callback: the Worker address followed by `/auth/callback`. Disable webhooks. Request only repository **Contents: read and write** and **Metadata: read**. Install it on **only Hebron-StoryMap**. Keep expiring user tokens enabled.
5. Set the public Worker variable `GITHUB_CLIENT_ID` to the app's client ID. In the Worker settings, add the app's client secret as the **secret** `GITHUB_CLIENT_SECRET`. Create a random secret of at least 32 characters and save it as the **secret** `SESSION_SECRET`. Do not put these secrets in the repository or paste them in chat. GitHub App registration and credential creation/entry require the account owner's manual step.
6. Deploy the Worker. Open its address and use **Sign in with GitHub**. Authorize the app. A successful authenticated request to `/api/session` confirms login, and `/api/draft` confirms database access. Test a draft edit on two signed-in sessions before publishing a real change.
7. On GitHub Pages, set `shared-mode.json` to `{"enabled":false,"sharedEditorUrl":"https://YOUR-WORKER.workers.dev/"}`. This adds an **Open shared editor** link to the original editor. The Worker overrides this endpoint with shared mode enabled.

## CLI alternative

From the `cloud/` directory, use Cloudflare's official Wrangler CLI after signing in:

```text
npx wrangler login
npx wrangler d1 create hebron-shared-drafts
```

Copy the returned database ID into `wrangler.toml`, then set the real client ID and deploy only after the app is registered:

```text
npx wrangler d1 migrations apply hebron-shared-drafts --remote
npx wrangler secret put GITHUB_CLIENT_SECRET
npx wrangler secret put SESSION_SECRET
npx wrangler deploy
```

Secrets should be entered through the CLI prompts, not command arguments. Do not commit `.dev.vars` files. For dashboard deployment, use `cloud/dist/worker.mjs`; for Wrangler deployment, use the normal source module.

## Collaboration and recovery

Changes save after four seconds without typing. Other users' changes are checked every twenty seconds while your draft is clean. Edits to different fields or slides merge automatically. Changes to the same field, deletion versus modification, or incompatible reordering pause saving and show the conflicting paths. Your browser draft and backup remain available. No version is silently overwritten.

The server retains the latest 100 draft revisions with editor names and timestamps. Sessions expire within two hours and are rechecked against current GitHub repository permissions on each API request. New shared uploads are limited to 8 MB each. Backups include accessible unpublished images so they remain portable.

Publish reads the saved shared revision, checks for external edits to the live story, and writes the HTML, editable content and new media as one Git commit. Updating the branch is non-forced; unrelated concurrent commits cannot be overwritten. A publish request ID prevents duplicate publication, and uncertain responses can be checked against GitHub commit history. GitHub Pages deployment follows the commit, so the public website may update a little later.

If publication is unconfirmed, check its status and GitHub before retrying. Do not treat a timeout as a successful publication. Existing local/ZIP editing remains available until cloud setup is complete.

## Costs and access

Cloudflare account quotas and GitHub API limits apply. Do not enable a paid plan or accept a billing commitment as part of setup without the owner's approval. Drafts are stored on Cloudflare, not in a public GitHub branch. Published story files remain public in GitHub as before.
