---
tags: [postgres, how-to]
---

# Back up and restore Postgres

Create a backup of a Postgres database that you can keep for up to two years, and restore it into a new database. Backups are stored in your team's disaster-recovery bucket and remain available after the source database is deleted.

Backups are separate from the [point-in-time recovery window](../reference/recovery-window.md), which only covers the last 2 to 30 days and is deleted together with the database. To restore a database that still exists to a recent point in time, see [Clone or restore Postgres](restore-point-in-time.md).

You must be a member of the team.

## Create a backup

=== "CLI"

    ```bash
    nais postgres backup create <POSTGRES-NAME> --team <TEAM> --environment <ENVIRONMENT>
    ```

    Optionally, set a name with `--name`. The default is `<POSTGRES-NAME>-<YYYYMMDD>-<HHMM>` in UTC. Optionally, set `--retention-days`: 1 to 730, counted from when the backup completes. The default is 30.

    Review the configuration and confirm. Check progress with:

    ```bash
    nais postgres backup list --postgres <POSTGRES-NAME> --team <TEAM> --environment <ENVIRONMENT>
    ```

=== "Console"

    1. Open your team in [Nais Console :octicons-link-external-16:](https://console.nais.io) and select **Postgres**.
    2. Select the database in the correct environment, then the **Backups** tab.
    3. Select **Create backup**.
    4. Optionally, change **Backup name**. The default is `<POSTGRES-NAME>-<YYYYMMDD>-<HHMM>` in UTC.
    5. Optionally, change **Retention (days)**: 1 to 730, counted from when the backup completes. The default is 30.
    6. Select **Create backup**.

    The list updates automatically while backups are in progress. If the status is **failed**, hover it to see the reason.

The backup runs asynchronously. Its status changes from **preparing** to **creating** to **completed**. Once the backup is completed, **Expires** shows when it will be deleted.

If the status is **failed**, create a new backup when the problem is fixed.

## List backups

=== "CLI"

    ```bash
    nais postgres backup list --team <TEAM>
    ```

    Add `--environment` or `--postgres <POSTGRES-NAME>` to narrow the list, or `--output json` for JSON, which includes the reason for failed backups.

=== "Console"

    Open your team in [Nais Console :octicons-link-external-16:](https://console.nais.io), select **Postgres**, then the **Backups** tab. Backups of a single database are also on the **Backups** tab of that database.

Backups of deleted databases are listed for the team, but not per database.

## Restore a backup

A restore creates a new database from a completed backup. It does not overwrite existing databases or move your workloads.

=== "CLI"

    ```bash
    nais postgres backup restore <BACKUP-NAME> <NEW-POSTGRES-NAME> --team <TEAM> --environment <ENVIRONMENT>
    ```

    If you leave out the backup name, the CLI lets you choose from the backups that can be restored. Optionally, adjust the resources with the [restore flags](../reference/backups.md#cli-flags).

    Review the configuration and confirm. Check progress with:

    ```bash
    nais postgres get <NEW-POSTGRES-NAME> --team <TEAM> --environment <ENVIRONMENT>
    ```

    Wait until **Restore status** is **Completed** and **Status** is **Ready**.

=== "Console"

    1. Open your team in [Nais Console :octicons-link-external-16:](https://console.nais.io) and select **Postgres**.
    2. Find the backup, either on the **Backups** tab of the team's Postgres page or on the **Backups** tab of the source database.
    3. Select **Restore** on the backup. This opens **Create Postgres** with the **Restore from backup** tab and the backup selected.
    4. Enter a **Database name** for the new database.
    5. Optionally, adjust the resources. See [what the restored database gets](../reference/backups.md#restored-database).
    6. Select **Restore database**.

    The new database's page shows the progress. Wait until it shows **Restore completed** and the database is ready.

Only completed backups that have not expired can be restored, and only into the same team and environment.

To move workloads to the restored database, follow [Move workloads to the clone](restore-point-in-time.md#move-workloads-to-the-clone) with the new database's name.

## Delete a backup

Backups are deleted automatically when they expire. To delete one earlier:

=== "CLI"

    ```bash
    nais postgres backup delete <BACKUP-NAME> --team <TEAM> --environment <ENVIRONMENT>
    ```

    If you leave out the backup name, the CLI lets you choose from the team's backups. The CLI asks for confirmation before deleting.

=== "Console"

    1. Find the backup in a **Backups** list as described in [List backups](#list-backups).
    2. Select the trash icon, then **Delete backup**.

Deletion permanently removes the backup from the disaster-recovery bucket and continues asynchronously. A backup cannot be deleted while a restore from it is still in progress.
