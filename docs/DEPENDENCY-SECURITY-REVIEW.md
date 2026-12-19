# Dependency and security review

**Review date:** 19 December 2026
**Branch:** `feature/umsetzia-operating-system`
**Lockfile:** `package-lock.json` on the current PR #4 branch, including runtime JWT verification dependency `jose` 6.3.1 (MIT) and test-only embedded Postgres dependency `@electric-sql/pglite` 0.6.3 (Apache-2.0).
**Runtime used:** Node.js v25.9.0, npm 11.12.1.

## Executive result

The full npm audit of the current committed lockfile reported **zero known vulnerabilities** across the dependency tree. The production-only audit also reported zero. npm registry signature verification passed for all 127 audited packages; 47 packages had verified attestations. `npm ls --all` exited successfully without invalid, extraneous, or unmet dependency entries. The PGlite package has no npm dependencies, declares Apache-2.0, and is dev-only. `jose` 6.3.1 is a production dependency for server-side Neon JWT verification and declares MIT; it has no runtime dependencies.

This is a point-in-time registry advisory/provenance check, not a guarantee that every package is free of vulnerabilities or malicious behavior. It does not replace code review, runtime/API testing, license review, infrastructure review, or ongoing monitoring.

## Commands and outcomes

Dependencies were installed from the existing lockfile with lifecycle scripts disabled:

```bash
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm audit --json
npm audit --omit=dev --json
npm audit signatures
npm ls --all
npm run lint
npm run build
```

| Check | Result |
|---|---|
| `npm ci --ignore-scripts` | Passed; clean locked install |
| `npm audit` (all dependencies, including development) | 0 info, 0 low, 0 moderate, 0 high, 0 critical |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npm audit signatures` | Passed; 127 verified registry signatures, 47 verified attestations |
| `npm ls --all` | Exit 0; no invalid, extraneous, or unmet entries reported |
| `npm run lint` | Passed (`tsc --noEmit`) |
| `npm run build` | Passed; 43 security/integration tests passed first, then Vite 6.4.6 transformed 1,737 modules |
| `npm test` | Passed; 43 tests including 10 embedded PostgreSQL 19.0/RLS integration tests and 8 Neon EdDSA/JWKS authentication tests |
| `git diff --check` | Passed |

Two pinned dependencies were added: `@electric-sql/pglite` 0.6.3 (dev-only) for the embedded PostgreSQL engine, and `jose` 6.3.1 (runtime) for cryptographic EdDSA/JWKS JWT verification in the Neon auth adapter. PGlite is not bundled into the app; `jose` is used only by server-side auth code. Both packages declare permissive licenses in their package metadata and have no declared package dependencies.

## Install-script warnings reviewed

The preview environment had warned about two dependency lifecycle scripts. Both scripts were inspected from the installed package files; neither was executed during the audit.

| Package | Locked version | Script | What the inspected script does | Decision |
|---|---:|---|---|---|
| `esbuild` | 0.25.12 | `node install.js` | Detects the current platform's optional binary, validates the binary version, and has a package-install/download fallback if the matching binary is unavailable. | Keep lifecycle script approval disabled. The optional platform binary was present and esbuild ran successfully in the build. |
| `protobufjs` | 7.6.6 | `node scripts/postinstall` | Checks the dependent package's `versionScheme` compatibility and can emit a warning when a dependency range uses an incompatible scheme. No network request or data upload is present in the inspected script. | Keep lifecycle script approval disabled; no need to run it for this build. |

The `npm ci --ignore-scripts` install and production build both succeeded. No `allowScripts` or package-manager permission was broadened. Do not approve lifecycle scripts globally; reconsider only if a future package update demonstrably requires a narrowly scoped script.

## Interpretation and limits

- `npm audit` evaluates the exact lockfile against advisories known to the configured npm registry at the time of the scan. A zero result is not a security certification.
- Registry signatures and attestations help verify package provenance/integrity; they do not prove that package code is safe.
- This review did not execute package install scripts, conduct a manual source audit of every transitive package, review every license, perform penetration testing, or validate production secrets/configuration.
- The connected GitHub integration did not expose a supported Dependabot-alert endpoint in this run. The npm audit did cover the full lockfile, but this report does not claim that GitHub repository alert settings were checked.
- Re-run the audit before production approval and after every dependency change; monitor new advisories during operation.

**Decision:** dependency audit gate for the current lockfile is complete with no known npm advisory findings. Keep install scripts blocked, retain PGlite as a pinned dev-only test dependency, use jose only in the server-side verification adapter, and re-run the audit on subsequent lockfile changes.
