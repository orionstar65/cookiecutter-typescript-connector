# cookiecutter-typescript-connector — Overview

## Purpose

`cookiecutter-typescript-connector` is a [Cookiecutter](https://cookiecutter.readthedocs.io/)
project template that scaffolds a new Pryon **UCP (Universal Connector Protocol)**
connector as a TypeScript + Express microservice. Running the template produces a
ready-to-build connector package (`@pryon/<slug>`) wired with the standard Pryon
internal libraries, the six UCP RPC route stubs, a Dockerfile, a Helm chart, and a
Bitbucket CI pipeline.

It is the canonical starting point for every connector in the Pryon connectors
ecosystem (the sibling `connectors` monorepo contains many connectors that follow
this same shape: `salesforce-connector`, `google-drive-connector`, `aws-s3-connector`,
`confluence-connector`, etc.). Its role in the platform is **developer tooling /
project bootstrap**, not a runtime service.

## Tech Stack

- **Language / runtime**: TypeScript `^5.9` targeting ES2022, Node.js (Docker base
  pins Node `22`; `package.json` toolchain uses `@types/node@^24`). ESM (`"type": "module"`).
- **Web framework**: Express `^5.2` via Pryon's wrapper `@pryon/express` `^1.6`.
- **Schema / protobuf**: `@pryon/api-schema-connect` (generated Connect/protobuf
  stubs) + `@bufbuild/protobuf` for `fromJson` request parsing.
- **Tooling**: ESLint `^9` + `typescript-eslint`, Prettier `^3.7`, Jest `^29`
  (`ts-jest`) with Supertest for route tests, `tsc-alias` + `tsconfig-paths` for
  path-alias resolution, `tsx`/`ts-node`, `shx`.
- **Template engine**: Cookiecutter (Jinja2 variable substitution), driven by
  `cookiecutter.json` and the `hooks/post_gen_project.sh` post-generation hook.
- **Packaging / infra**: Docker (Chainguard hardened Node base), Helm v2 chart
  format wrapping the `pryon-microservice` library chart, Bitbucket Pipelines CI.

## Architecture & Key Components

The repo has two layers:

1. **Template machinery** (repo root):
   - `cookiecutter.json` — declares the prompt variables: `author`, `username`,
     `email` (derived `<username>@pryoninc.com`), `name`, `slug` (slugified `name`),
     `package` (slug with `-`→`_`), `version`, `description`.
   - `hooks/post_gen_project.sh` — runs after generation: `git init`,
     `npm run login && npm install`, then an initial commit. Bitbucket repo-creation
     and `git push` lines are present but commented out.
   - `README.md` — usage docs (invoke via `cookiecutter pryoninc:cookiecutter-typescript-connector`).

2. **The rendered package template** in the `{{ cookiecutter.slug }}/` directory
   (Jinja variables get substituted into file contents and paths at generation time):
   - `src/index.ts` — entrypoint. Instantiates `@pryon/express` `Server`, mounts the
     router under `/api/connector/v1alpha1/connectors/:connectorId`, and selects auth
     middleware: `LocalAuth()` when `env == Local`, else `AccessServiceAuth`. Calls
     `start()` and prints routes when run as the main module.
   - `src/routes.ts` — defines the **six UCP RPC route stubs**, each validated against
     an `@pryon/api-schema-connect` request schema and currently returning
     `501 NOT_IMPLEMENTED` with commented reference implementations:
     - `GET /contents:pull` → `PullContentsRequestSchema` (discovery/listing)
     - `GET /content/metadata` → `GetMetadataRequestSchema`
     - `GET /content-data:download` → `DownloadContentDataRequestSchema`
     - `GET /content/read-permission` → `GetReadPermissionRequestSchema`
     - `GET /group-permissions` → `ListGroupPermissionsRequestSchema`
     - `GET /group-permission/members` → `ListGroupPermissionMembersRequestSchema`
   - `src/client.ts` — auth boundary. `connect(credential: ServiceConnect)` is meant
     to parse Access-Service credentials into an authenticated client for the System
     of Record. Stub throws `Not Implemented`.
   - `src/resolver.ts` — pure-functional `resolve(uri, $)` that maps a URI string to a
     URL (often a `@pryon/file-system` entry). Stub throws `501`.
   - `src/transforms.ts` — stateless transforms (`ContentItem`, `ResponseMetadata`)
     that map System-of-Record props into UCP schema objects; emphasizes
     `map`/`filter`/`reduce`, mutation-free style.
   - `src/tools.ts` — `groups()` / `groupMemebers()` (sic) helpers for group/member
     permission listing. Stubs throw `501`.
   - `test/` — Jest + Supertest suites scaffolded per concern: `crawl.test.ts`,
     `resolve.test.ts`, `listables.test.ts`, `contracts.test.ts`, plus a baseline
     `pass.test.ts`.

> Note: the generated package implements the UCP RPCs as `GET` routes (e.g.
> `GET /contents:pull`), whereas the monorepo `CLAUDE.md` contract summary documents
> them as `POST`. This template is the GET-style variant — treat the contract table
> in `.cursor/rules/ucp.mdc` as authoritative when in doubt.

## Directory Guide

| Path | Role |
|------|------|
| `cookiecutter.json` | Template variable definitions / prompts |
| `hooks/post_gen_project.sh` | Post-generation script (git init, npm login/install, commit) |
| `README.md` | How to run the template (root-level) |
| `{{ cookiecutter.slug }}/` | The package skeleton that gets rendered |
| `{{ cookiecutter.slug }}/src/` | Connector source: index, routes, client, resolver, transforms, tools |
| `{{ cookiecutter.slug }}/test/` | Jest/Supertest test scaffolds |
| `{{ cookiecutter.slug }}/docker/` | `release.sh` build/push script + `secrets/` mount dir |
| `{{ cookiecutter.slug }}/helm/` | Helm chart (`Chart.yaml`, `values.yaml`, `templates/service.yaml`, `release.sh`) |
| `{{ cookiecutter.slug }}/Dockerfile` | Multi-stage-ish build on Chainguard Node image |
| `{{ cookiecutter.slug }}/docker-compose.yaml` | Local `app` + `devbox` services |
| `{{ cookiecutter.slug }}/bitbucket-pipelines.yml` | CI: init → test → release-docker (+ release-helm on `main`) |
| `{{ cookiecutter.slug }}/profile.sh` | Shell env bootstrap used by CI/release scripts |
| `{{ cookiecutter.slug }}/{{ '' }}.env` | Renders to `.env` with local `PRYON_*` settings |
| `hello-connector/` | A previously-generated example output of this template (sample/scratch) |

## Relationships & Dependencies

**Upstream (what the rendered connector needs):**
- `@pryon/express` (sibling library, likely the `pryon-express` package seen in the
  `connectors` monorepo) — provides `Server`, auth middleware (`AccessServiceAuth`,
  `LocalAuth`), `validate`, and `settings`. Evidence: imports in `src/index.ts`,
  `src/routes.ts`.
- `@pryon/api-schema-connect` — generated Connect/protobuf request & response schemas
  for the connector and access APIs. Evidence: `connector_pb.js`, `service_pb.js`
  imports. These ultimately derive from the sibling **`schemas`** repo
  (`bitbucket.org/pryoninc/schemas`, referenced in `@see` comments).
- **Pryon Access Service** (`ext-access.pryon.svc.cluster.local`) — issues the
  `ServiceConnect` credential that `client.connect()` consumes. Evidence: `client.ts`
  doc comment + `PRYON_ACC_HOSTPORT` in `helm/values.yaml`. Comments note this is
  "soon to be replaced with the Connector Gateway."
- `@pryon/file-system` / `sharepoint-file-system` — referenced as the resolver/filesystem
  pattern to extend. Evidence: `@see` links in `resolver.ts`.

**Downstream (what consumes the output):**
- Every Pryon UCP connector generated from this template (the sibling `connectors`
  monorepo connectors share this exact module layout, scripts, and Helm/CI shape).

**External systems / registries:**
- **Google Artifact Registry** (`operations-214718` GCP project):
  - npm: `us-central1-npm.pkg.dev/operations-214718/pryon-ui-library` (`.npmrc`,
    `publishConfig`) — auth via `google-artifactregistry-auth`.
  - Docker: `us-docker.pkg.dev/operations-214718/pryon` (images) and
    `.../chainguarddirect/...node` (base image).
  - Helm: `oci://us-docker.pkg.dev/operations-214718/pryon-helm-charts` (depends on
    `pryon-microservice` library chart `0.62.0-1470`).
- **Bitbucket** (`bitbucket.org/pryoninc/<slug>`) — origin/repo home and CI host
  (this template repo predates the migration to the local `connectors` monorepo;
  generated metadata still points at Bitbucket).
- **Kubernetes** — deployed into the `pryon` namespace as `int-<slug>` with an
  internal ingress host `int-<slug>.pryon.svc.cluster.local`.

## Build / Run / Test

(Commands below run inside a *generated* package; scripts come from
`{{ cookiecutter.slug }}/package.json`.)

```bash
# Generate a new connector from this template
cookiecutter pryoninc:cookiecutter-typescript-connector

# Authenticate to GCP-backed npm/docker/helm registries
npm run login          # login:npm + login:docker + login:helm

npm install
npm run build          # tsc --build  (postbuild: tsc-alias rewrites path aliases)
npm start              # node dist/index.js

npm run lint           # eslint + prettier --check src
npm test               # jest (NODE_ENV=local, experimental-vm-modules)

npm run docker         # docker compose up  (predocker builds w/ gcloud access token)
```

- Path alias `@pryon/<slug>/*` → `./src/*` is configured in `tsconfig.json` and
  resolved at runtime/build via `tsc-alias` / `tsconfig-paths`.
- Local config comes from `.env` (rendered from `{{ '' }}.env`) with `PRYON_*`
  variables and a local Access credential JSON path.

## Deployment

- **Docker**: built from the Chainguard-hardened Node base; needs `NPM_TOKEN`
  (a gcloud access token) as a build arg to install private `@pryon` packages.
  `docker/release.sh` tags/pushes to `us-docker.pkg.dev/operations-214718/pryon`
  with branch/version/`latest` tagging rules.
- **Helm**: `helm/` chart wraps the `pryon-microservice` library chart; `release.sh`
  packages and pushes to the OCI Helm registry. `service.yaml` simply includes
  `pryonmicroservice.microservice`. Defaults: 1 replica, 1Gi/1cpu requests=limits,
  REST + metrics on `8080`, startup/liveness/readiness probes on `/alive` and `/ready`.
- **CI (Bitbucket Pipelines)**: `init` → `test` → `release-docker` on every run;
  `release-helm` additionally runs on `main` and **only when `helm/Chart.yaml`
  changes** (you must bump the chart version to trigger a Helm release). Tag pushes
  (`v*`) release a versioned image.

## Notes & Gotchas

- **Stale README**: the root `README.md` describes an older flat layout (no
  `helm/`, `docker/`, `profile.sh`, `resolver.ts`, etc.). The actual template under
  `{{ cookiecutter.slug }}/` has since grown; trust the directory, not the README.
- **Bitbucket vs. monorepo**: this template targets standalone Bitbucket repos. The
  Pryon `connectors` work has since consolidated into a local monorepo, so generated
  Bitbucket URLs / CI may be legacy.
- **GET-style UCP routes** here differ from the POST-style contract table in the
  monorepo `CLAUDE.md` (see Architecture note above).
- **Private registries**: `npm run login` (Google Artifact Registry auth) is required
  before `npm install` / Docker build will succeed; Docker builds inject the token via
  `--build-arg NPM_TOKEN=$(gcloud auth print-access-token)` and delete `.npmrc` after.
- **Everything is a stub**: `client.connect`, `resolver.resolve`, `tools.groups`,
  `tools.groupMemebers`, and all six routes throw / return `501` by design — implement
  them per connector. `transforms.ts` typing is intentionally loose (`noImplicitAny: false`).
- **`hello-connector/`** at the repo root is a generated sample output, not part of
  the template machinery.
- **Devbox naming**: `@pryon/salesforce-connector` appears as a `file:src` devDependency
  in `package.json` — a leftover from whichever connector the template was last edited
  against; expect to rename it.
