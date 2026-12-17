---
tags: [workloads, how-to, debugging, kubectl, debug, attach, oom, memory, leaks]
---

# Debugging workloads

A useful place to start when you have problems getting your pods running is the [troubleshooting guide](troubleshooting.md).

It can also be useful to check out the official documentation from Kubernetes.
Keep in mind that in the Kubernetes documentation, the term "application" is a more general concept than a Nais application.

- [Troubleshoot Applications](https://kubernetes.io/docs/tasks/debug-application-cluster/debug-application/)
- [Debug Running Pods](https://kubernetes.io/docs/tasks/debug-application-cluster/debug-running-pod/)

!!! tip

    Before you begin debugging, make sure that your application follows [good practices for Nais workloads](../explanations/good-practices.md).

## `kubectl` debug

Run an [ephemeral container :octicons-link-external-16:](https://kubernetes.io/docs/concepts/workloads/pods/ephemeral-containers/) in a pod with `kubectl debug`:

```bash
kubectl debug -it <pod-name> \
  --target=<application-name> \
  --image="europe-north1-docker.pkg.dev/nais-io/nais/images/debug:latest" \
  --profile=restricted
```

`--target` shares the application container's process namespace, which is required for JVM diagnostics (`jcmd`, `jmap`) and accessing the application's `/tmp`.

Note the ephemeral container name printed when the session starts (for example `debugger-xxxxx`) if you need to copy files out later.

!!! info "Ephemeral container restrictions"

    Ephemeral containers must use an allowed image, run as non-root with `--profile=restricted`, and cannot mount volumes.

### Accessing the application's `/tmp`

Ephemeral containers are not allowed to mount volumes, including `writable-tmp`.

Instead, when you attach with `--target=<application-name>` using `europe-north1-docker.pkg.dev/nais-io/nais/images/debug:latest`, the debug container runs as UID/GID `1069:1069` (matching Nais application defaults) and can access the application container's `/tmp` at `/proc/<pid>/root/tmp` (typically `/proc/1/root/tmp`).

If your application overrides its user or group, pass matching `runAsUser` and `runAsGroup` values via `--custom`:

```bash
kubectl debug -it <pod-name> \
  --target=<application-name> \
  --image="europe-north1-docker.pkg.dev/nais-io/nais/images/debug:latest" \
  --profile=restricted \
  --custom=<(echo '{"securityContext":{"runAsUser":1000,"runAsGroup":1000}}')
```

The application container must be running for `/proc/<pid>/root` to exist.

## `kubectl` attach

If you want to attach to a running process inside a running container you need to use `kubectl attach`.
You can read more about the command over at [kubernetes.io/docs](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_attach/).

```bash
# Switch to raw terminal mode; sends stdin to 'bash' in ruby-container from pod mypod
# and sends stdout/stderr from 'bash' back to the client
kubectl attach mypod -c ruby-container -i -t
```

## Debugging Memory Leaks

If you experience memory leaks in Java processes you can get heap dumps either automatically on OOM or on-demand.

### Automatically on OOM

Use `JDK_JAVA_OPTIONS` to enable automatic heap dumps on OutOfMemoryError (OOM) to `/tmp`:

```yaml
env:
  - name: JDK_JAVA_OPTIONS
    value: -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/tmp
```

The `/tmp` volume persists across container restarts in the same pod. Once the application container has restarted, retrieve the heap dump from `/proc/<pid>/root/tmp` using a debug container as shown below.

### Triggering with JMX

You can monitor and debug memory usage you can use remote JMX with JConsole or VisualVM. 

Enable remote JMX by adding this to your application manifest:
```
env:
  - name: JDK_JAVA_OPTIONS
    value: -Dcom.sun.management.jmxremote -Dcom.sun.management.jmxremote.port=9999 -Dcom.sun.management.jmxremote.authenticate=false
      -Dcom.sun.management.jmxremote.ssl=false -Dcom.sun.management.jmxremote.local.only=false
      -Djava.rmi.server.hostname=localhost -Dcom.sun.management.jmxremote.rmi.port=9999
```

Set up port-forwarding to port `9999` on one of the pods:
```kubectl port-forward pod/[POD] 9999:9999```

Run `jconsole`/`visualvm` with `localhost:9999` without authentication.

### Manually on-demand

Start a debug container targeting your application container (this also works for distroless images without a shell or JDK tools):

```bash
kubectl debug -it <pod-name> \
  --target=<application-name> \
  --image="europe-north1-docker.pkg.dev/nais-io/nais/images/debug:latest" \
  --profile=restricted
```

Inside the debug container, find the Java process PID (usually `1`) and create a heap dump in `/tmp`:

```bash
ps -ef
jcmd <pid> GC.heap_dump /tmp/heap.hprof
```

The JVM writes `/tmp/heap.hprof` into the application container's `/tmp`, which is available from the debug container at `/proc/<pid>/root/tmp/heap.hprof`.

### Getting the heap dump

While the debug container is still running, copy the heap dump to your local machine from another terminal. Include `--retries` so large files resume automatically if the connection drops:

```bash
kubectl cp <pod-name>:/proc/<pid>/root/tmp/heap.hprof ./heap.hprof -c <debugger-container> --retries=5
```

Remove the file from the debug container afterwards to free up `/tmp`:

```bash
rm /proc/<pid>/root/tmp/heap.hprof
```

Inspect the heap dump with tools like JProfiler, VisualVM, or IntelliJ.

## FAQ

### I get an HTTP 503 Service Unavailable error when visiting the ingress for my application, why?

???+ faq "Answer"

    This indicates that your application is not ready to serve traffic. This is usually due to one of the following:

    - The application is not deployed to the cluster
    - The application is not up and running. This can be caused by a problem with the application itself, for example:
        - The application doesn't respond to any configured [health checks](../explanations/good-practices.md#implements-readiness-and-liveness-endpoints)
        - The application only has a [single pod or replica](../application/reference/spec.md#replicas), and that pod is not running
        - The application is configured incorrectly (e.g. has missing required dependencies, has the wrong image, etc.)

### My application gets an HTTP 504 Gateway Timeout error when attempting to communicate with another application, why?

???+ faq "Answer"

    If you're using [service discovery](../application/explanations/expose.md#service-discovery), ensure that the [access policies](../reference/access-policies.md) for both applications are correctly set up.

    Otherwise, ensure that the other application is running and responding to requests in a timely manner (see also [ingress customization](../reference/environments.md) for timeout configuration).
