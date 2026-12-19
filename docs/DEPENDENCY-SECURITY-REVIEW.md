# Dependency and security review

**Review date:** 19 December 2026  
**Scope:** PR #4 branch `feature/umsetzia-operating-system`, commit `c37dc518ddf5c7b4e2fcfd80d661492960f9b146`. This is a focused, version-based advisory review of selected direct dependencies and packages named in the latest Vercel build warnings. It is not a full `npm audit`, SBOM review, penetration test, or security certification.

## Lockfile snapshot

The lockfile resolves the following versions:

| Package | Resolved version | Role / note |
|---|---:|---|
| `vite` | 6.4.6 | Build tool |
| `esbuild` | 0.25.12 | Transitive build dependency; install script flagged by npm |
| `protobufjs` | 7.6.6 | Transitive dependency of `@google/genai`; install script flagged by npm |
| `@google/genai` | 1.42.0 | Direct server-side SDK dependency |
| `react` / `react-dom` | 19.2.4 | Client application |
| `react-router-dom` | 7.18.8 | Client routing |
| `typescript` | 5.8.3 | TypeScript compiler |

The lockfile contains no `react-server-dom-*` packages.

## Findings

### No immediate package upgrade identified from this focused advisory check

- **Vite 6.4.6:** the 16 December 2026 development-server remote-code-execution advisory affects Vite versions below 6.4.6 in the 6.x line; the lockfile is at the patched boundary. The deployed artifact is a production Vite build, not the Vite development server. Reference: https://github.com/advisories/GHSA-p4f5-76q4-ffq7
- **protobufjs 7.6.6:** two advisories published 9 December 2026 affect versions before 7.6.6 and identify 7.6.6 as fixed. The locked version is therefore the patched 7.x release. References: https://github.com/advisories/GHSA-vr58-973w-rrxh and https://github.com/advisories/GHSA-85hq-9rm8-3w8q
- **esbuild 0.25.12:** the reviewed public advisory summaries identify the known 0.25.x issue as fixed in 0.25.0; a separate later issue applies to 0.27.3–0.28.0, not 0.25.12. This is not a substitute for a complete transitive audit. References: https://github.com/advisories/GHSA-67mh-4wv8-2f99 and https://npmscan.io/package/npm/esbuild%400.25
- **react-router-dom 7.18.8:** current package advisory summaries report no direct known advisory for this exact version. Reference: https://security.snyk.io/package/npm/react-router-dom/7.18.8
- **React Server Components advisories:** the reviewed critical/high advisories affect `react-server-dom-*` packages. Those packages are absent from this lockfile; this project uses a client-side React/Vite app and does not use a React Server Components framework. Reference: https://github.com/react/react/security/advisories/GHSA-xqc2-xf4c-x3h3
- **@google/genai 1.42.0:** no direct advisory was identified in the package-level sources checked. Its transitive `protobufjs` version was checked separately above. Package-level advisory checks do not prove all transitive dependencies are clear.

## Vercel build warnings

The 19 December preview build completed successfully:
- `npm run lint` / `tsc --noEmit` passed.
- `npm run build` / `vite build` passed; 1,733 modules transformed.
- npm warned that install scripts for `esbuild@0.25.12` and `protobufjs@7.6.6` are not covered by `allowScripts`.

These are install-script approval warnings, not vulnerability findings. No install scripts were approved and no package permissions were broadened. The build succeeded without doing so. Keep this restrictive posture unless a documented package need and source review justify a narrowly scoped approval.

Vercel also emitted an unknown `cache-dir` npm environment-config warning. It did not fail the build and does not originate from a dependency version in the lockfile; investigate the build environment separately if it persists.

## Follow-up before public launch

1. Run a complete `npm audit` (or equivalent OSV/GitHub dependency scan) against this exact lockfile in a controlled environment and retain the machine-readable output.
2. Review the full transitive tree, package provenance, licenses, and any newly disclosed advisories immediately before production approval.
3. Re-run the audit after dependency updates; avoid broad major-version upgrades without compatibility tests.
4. Keep npm install scripts disabled by default; review the exact script and package provenance before approving any one package.
5. Keep dependency/security review separate from visual QA, API abuse testing, privacy review, and legal launch gates.

**Decision:** no dependency changes or install-script permissions were made as part of this review. The dependency gate is **partially reviewed, not complete** until a full lockfile audit is run.
