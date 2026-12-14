# UpperCervicalCare.com × Cricket — a first look

A clickable, demo-ready static site showing what UpperCervicalCare.com's own Cricket instance
could look like, led by **Atlas**, a master agent built from the company's leadership brief
(kept private — not included in this repo).

This is a front-end mock only — there is no backend, database, API route, or external
integration of any kind. It builds as a fully static site (`next build` with
`output: "export"`) and can be hosted anywhere that serves plain files, including GitHub Pages.
All business data (clinics, doctors, revenue, dashboards) is clearly-fictional sample data, and
the one sample clinic URL uses the reserved `.example` domain. It is not a finished product;
every screen says so.

## Screens (in demo order)

1. **Sign in & workspace picker** (`/`) — three teammates (Aaron, Billy, Jess), each with a
   private space and the shared team space.
2. **Home** (`/home`) — one big chat with Atlas, the master agent / AI CEO, with proactive
   suggestion cards.
3. **Proactive work** (`/work`) — watch Atlas draft doctor outreach emails or a patient
   education article end to end, with every step visible.
4. **Connections** (`/connections`) — one-click connection tiles (Claude, directory data,
   analytics, billing, etc).
5. **Company brain** (`/brain`) — a visual map of what's shared with the team vs. private.
6. **Clinic agents** (`/clinics`) — spin up a dedicated sub-agent and knowledge space for a
   clinic starting from its website.
7. **Dashboard on request** (`/dashboard`) — a doctor retention dashboard generated live.
8. **Flag & plan** (`/plan`) — Atlas flags a gap and proposes a plan; nothing runs until a
   human clicks Approve.
9. **Store** (`/store`) — a UpperCervicalCare.com-branded storefront with sample products.
10. **Team collaboration** (`/team`) — share an item from a private space to the team space,
    with comments.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Atlas's chat

The chat on `/home` is fully client-side and always runs a scripted conversation
(`src/lib/chatScript.ts`), written in Atlas's voice. There is no API route and no model key —
this keeps the whole site static and safe to hand to a client as a public link with nothing to
configure.

## Building a static export

```bash
BASE_PATH=/<repo-name> npm run build
```

Output goes to `./out`. `BASE_PATH` (optional) prefixes every route, asset and link so the site
works when served from a subpath, e.g. `https://<owner>.github.io/<repo-name>/`. Leave it unset
to build for the root of a domain.

## Deploying to GitHub Pages

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) builds and deploys the site with
`actions/deploy-pages` on every push to `main`, setting `BASE_PATH` from the repository's own
name automatically.

**One-time setup, before the first deploy:** in the repo's **Settings → Pages**, under
**Build and deployment**, set **Source** to **GitHub Actions**. GitHub Pages can't be created
by the workflow's own token the first time — this one click creates the Pages site; after that,
every push to `main` deploys automatically. The site then publishes to
`https://<owner>.github.io/<repo-name>/`.

To test a build locally under a subpath the way GitHub Pages would serve it:

```bash
BASE_PATH=/ucc-cricket-demo npm run build
node scripts/static-server.js ./out /ucc-cricket-demo 4173
# then open http://127.0.0.1:4173/ucc-cricket-demo/
```

## Brand

Colors, type and logos follow the supplied UC Brand Guide: Navy `#10334C`, UC blue `#2A7FC2`,
UC gold `#BC9B69`, Cream `#F8F4EC`, Mist `#E7F3FA`. Headlines use Montserrat Bold in sentence
case; body copy uses Lato.
