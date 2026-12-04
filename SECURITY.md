# Security policy

## Supported versions

Security fixes are released for the latest minor version of `@takeaglass/core` and `@takeaglass/react`.

## Reporting a vulnerability

Please **do not** open a public issue. Report it privately through [GitHub Security Advisories](https://github.com/wcksnrdn/takeaglass/security/advisories/new). You'll get a response within a few days, and credit in the release notes once a fix ships, if you want it.

## How releases are protected

- Packages are published only by `.github/workflows/release.yml` on `main`, through [npm trusted publishing](https://docs.npmjs.com/trusted-publishers). No npm token exists, and every version carries a provenance attestation linking it to the commit and workflow run that built it. Verify with `npm audit signatures`.
- `main` cannot be force-pushed or deleted, and outside changes land only through pull requests with green CI. Release tags are immutable.
- Every pull request runs CodeQL and a dependency review that blocks known-vulnerable dependencies. OpenSSF Scorecard tracks the overall posture.
- Dependencies never run install scripts (`ignore-scripts` in `.npmrc`), git-hosted dependencies are refused, and Dependabot waits seven days before proposing a new release. All GitHub Actions are pinned to commit SHAs.
