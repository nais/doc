---
tags: [attestation, sbom, how-to]
---

# Generate SBOM

Simply add [nais/docker-build-push](https://github.com/nais/docker-build-push) to your workflow.

```yaml
 - uses: nais/docker-build-push@v0 # Should be pinned (1)
   id: docker-push
   with:
     team: myteam # required
     salsa: true # optional, defaults to true
     # ... other options removed for readability
```

1. GitHub actions should be pinned to a SHA for better security. Read more in GitHub [Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use#using-third-party-actions).

??? note "Opt out"
    Opt out of SBOM generation and attestation for this workload by setting the `salsa` input to `false`.

    ```yaml
    salsa: false
    ```

### Attest sign

The `nais/docker-build-push` action pushes to Google Artifact Registry (GAR) by default.
If you push to another registry, use [nais/attest-sign :octicons-link-external-16:](https://github.com/nais/attest-sign) to generate an SBOM and sign the attestation.

```yaml
 - uses: nais/attest-sign@v1 # Should be pinned (1)
   id: attest-sign
   with:
     image_ref: my-image@sha256:12345 # required
     sbom: my-image.json # optional
     # ... other options removed for readability
```

1. GitHub actions should be pinned to a SHA for better security. Read more in GitHub [Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use#using-third-party-actions).
