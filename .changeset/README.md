# Changesets

Every PR that changes a published package (`@takeaglass/core`, `@takeaglass/react`) needs a changeset:

```bash
npm run changeset
```

Pick the packages, the bump type (patch / minor / major) and write a one-line summary for the changelog. The release workflow turns pending changesets into a "Version Packages" PR, and publishes to npm when it is merged. The two packages are versioned together.
