# Install Node, Bun and the SDK

[Scaffolder release availability](cli.md#release-availability): the integrated refusal
behavior requires v2.0.1 or newer; historical v2.0.0 predates the safeguards.

Node 24 LTS is primary. The packages declare Node>=24.0.0. Bun is tested separately;
choose Bun or Elysia when you want a Bun server. Published core/initializer versions are 2.0.1; client remains 2.0.0.

=== "Generate an app"

    ```sh
    npm create cellsweb-rpc-api@latest my-api -- --framework=node --pm=npm --yes
    cd my-api
    npm run dev
    ```

=== "Existing server"

    ```sh
    npm install @cellsweb/rpc-core@2.0.1 @sinclair/typebox
    ```

=== "Client / React"

    ```sh
    npm install @cellsweb/rpc-client@2.0.0
    # Only for a React application:
    npm install react react-dom
    ```

| Choice | Values / behavior |
|---|---|
| `--framework` / `-f` | node, bun, elysia, express, fastify, hono, ultimate-express |
| `--pm` | npm, pnpm, yarn, bun; default pnpm |
| `--yes` | Accept defaults without TTY prompts |
| `--skip-install` | Write the project without installing dependencies |

[Five-minute quickstart](quickstart.md) · [All CLI flags/prompts](cli.md) ·
[Adapter matrix](adapters.md) · [Go installation](https://cellsweb.github.io/crpc-go/getting-started/).
