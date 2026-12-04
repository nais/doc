---
tags: [ vulnerabilities, reference ]
---

# Vulnerability reference

## Known limitations and alternatives

By default, `nais/docker-build-push` generates an SBOM from the built container image using [Trivy :octicons-link-external-16:](https://github.com/aquasecurity/trivy-action).
Trivy inspects `.jar` files in the image directly without running Gradle or Maven dependency resolution, so it produces a simplified dependency list rather than a full graph of nested transitive dependencies.

Gradle and Maven CycloneDX plugins can generate a deeper dependency graph at build time.

!!! warning "Build-tool SBOMs exclude OS packages"
    Nais scans only the attested SBOM attached to your image.
    If you replace the image SBOM using `byosbom` with output from a Gradle or Maven plugin, Nais will not see OS packages from your container base image.

### Gradle Plugin

??? note "Gradle Plugin"

    Add the following plugin to your `build.gradle*` file.

    ```groovy
        id("org.cyclonedx.bom") version "1.x.x"
    ```

    In your workflow you can generate a SBOM with the following gradle task command:

    ```yaml
        - name: Generate and output SBOM
          run: ./gradlew cyclonedxBom
    ```

    The SBOM will be default located at `build/reports/bom.json`. Pass the SBOM to the `nais/docker-build-push` action with the following input:

    ```yaml
        uses: nais/docker-build-push@v0 # Should be pinned (1)
        with:
          byosbom: build/reports/bom.json
    ```

    1. GitHub actions should be pinned to a SHA for better security. Read more in GitHub [Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use#using-third-party-actions).

    For `nais/attest-sign` action:

    ```yaml
        uses: nais/attest-sign@v1 # Should be pinned
        with:
            sbom: build/reports/bom.json
    ```

    For more info about settings check out the [CycloneDx Gradle Plugin](https://github.com/CycloneDX/cyclonedx-gradle-plugin)

### Maven Plugin

??? note "Maven Plugin"

    Add the following to your `pom.xml` file.

    ```xml
        <plugins>
            <plugin>
                <groupId>org.cyclonedx</groupId>
                <artifactId>cyclonedx-maven-plugin</artifactId>
                <executions>
                    <execution>
                        <phase>package</phase>
                        <goals>
                            <goal>makeAggregateBom</goal>
                        </goals>
                    </execution>
                </executions>
            </plugin>
        </plugins>
    ```

    In your workflow you can generate a SBOM with the following maven command:

    ```yaml
        - name: Generate and output SBOM
          run: ./mvnw package
    ```

    The SBOM will be default located at `target/bom.json`. Pass the SBOM to the `nais/docker-build-push` action with the following input:

    ```yaml
        uses: nais/docker-build-push@v0 # Should be pinned (1)
        with:
          byosbom: target/bom.json
    ```

    1. GitHub actions should be pinned to a SHA for better security. Read more in GitHub [Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use#using-third-party-actions).

    For `nais/attest-sign` action:

    ```yaml
        uses: nais/attest-sign@v1 # Should be pinned
        with:
            sbom: target/bom.json
    ```

    For more info about settings check out the [CycloneDx Maven Plugin](https://github.com/CycloneDX/cyclonedx-maven-plugin)

