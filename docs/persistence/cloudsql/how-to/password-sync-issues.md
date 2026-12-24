---
title: Workaround for password synchronization issues
tags: [postgres, password, credentials, how-to]
---

Use [`nais cloudsql password rotate`](../../../operate/cli/reference/cloudsql/password/rotate/README.md) to rotate the password for your Postgres database user.

```bash
nais cloudsql password rotate <app-name> \
  --team <team> \
  --environment <environment> \
  --reason "Investigating password synchronization issues"
```

### Manually

Retrieve the password from the secret google-sql-`MYAPP` in your namespace (the password is base64 encoded):

```shell
kubectl get secret google-sql-<MYAPP> -o jsonpath="{ .data['<YOUR PASSWORD VARIABLE>'] }" | base64 -d
```

Log in to the Google [Cloud Console](https://console.cloud.google.com) and set the password manually for the application user in the sql instance:
SQL -> `DB_INSTANCE` -> Users -> `USERNAME` -> Change password
