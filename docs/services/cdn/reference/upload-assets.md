---
tags: [cdn, upload, reference]
title: CDN Upload Action
---

This is the reference documentation for the [CDN Upload GitHub action](../how-to/upload-assets.md).

## Inputs

The action accepts the following inputs:

`team`

:   **Required**. Team name.

`tenant`

:   **Optional**. Tenant name.

    Defaults to the tenant configured for the GitHub organization running the workflow.

`source`

:   **Required**. Source directory.

`destination`

:   **Required**. Destination directory.

`source_keep_parent_name`

:   **Optional**. Keep the parent directory name in the destination path.

    Default value: `true`

`headers`

:   **Optional**. Set headers on the uploaded files.

    Default value: `<empty>`

    Accepts a multi-line string with one `key: value` pair per line.
    The headers apply to all files uploaded by the action.

    ```yaml
    headers: |-
      cache-control: 'public, max-age=31536000, immutable'
      content-type: 'application/json; charset=utf-8'
    ```

    The following headers can be set: `cache-control`, `content-disposition`, `content-encoding`, `content-language`, `content-type` and `custom-time`.

    Custom metadata can be set by prefixing the key with `x-goog-meta-`:

    ```yaml
    headers: |-
      x-goog-meta-my-key: 'my-value'
    ```

    See [Google's documentation on object metadata :octicons-link-external-16:](https://docs.cloud.google.com/storage/docs/metadata) for details.

`cache_invalidation`

:   **Optional**. Invalidate cached content after upload.

    Default value: `false`

    This is an asynchronous operation and may take up to 15 minutes after the action has run.
    Invalidation is intended for use in exceptional circumstances, not as part of your normal workflow.

    See also [Google's documentation on best practices for cache invalidation :octicons-link-external-16:](https://cloud.google.com/cdn/docs/best-practices#invalidation).

`no_cache_paths`

:   **Optional**. Comma separated list of paths that should not be cached.

    Default value: `<empty>`

    Takes precedence over any `cache-control` header set with `headers`.

`project_id`

:   **Optional**. Google Cloud project ID where buckets are hosted.

    Only used as a fallback when the platform configuration cannot be fetched automatically. You normally don't need to set this.

`identity_provider`

:   **Optional**. Google Workload Identity Provider.

    Only used as a fallback when the platform configuration cannot be fetched automatically. You normally don't need to set this.

## Outputs

`uploaded`

:   Comma-separated list of successfully uploaded files.

    Available as `${{ steps.<job-id>.outputs.uploaded }}`
    For example:

    ```yaml
    - id: 'upload-cdn'
      name: Upload static files to CDN
      uses: nais/deploy/actions/cdn-upload/v2@v2
      ...
    ```

    will be available in future steps as `${{ steps.upload-cdn.outputs.uploaded }}`.
