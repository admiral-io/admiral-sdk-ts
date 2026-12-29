# admiral-sdk-ts

TypeScript client library for the [Admiral](https://admiral.io/?utm_source=github&utm_medium=referral&utm_campaign=admiral-sdk-ts) API.

Built on [ConnectRPC](https://connectrpc.com), and works in both browsers and Node.js.

## Installation

```bash
npm install @admiral-io/sdk
```

You also need a Connect transport for your runtime:

```bash
# Browser
npm install @connectrpc/connect-web

# Node.js
npm install @connectrpc/connect-node
```

## Quick Start

```typescript
import { createClient } from "@admiral-io/sdk";
```

### Browser

```typescript
import { createConnectTransport } from "@connectrpc/connect-web";

const transport = createConnectTransport({
  baseUrl: "/api",
});

const client = createClient(transport);
// await client.agent.methodName({ ... });
// await client.job.methodName({ ... });
// await client.agentRuntime.methodName({ ... });
// await client.apiKey.methodName({ ... });
// await client.changeSet.methodName({ ... });
// await client.credential.methodName({ ... });
// await client.environment.methodName({ ... });
// await client.healthcheck.methodName({ ... });
// await client.history.methodName({ ... });
// await client.integration.methodName({ ... });
// await client.invitation.methodName({ ... });
// await client.organization.methodName({ ... });
// await client.project.methodName({ ... });
// await client.registry.methodName({ ... });
// await client.run.methodName({ ... });
// await client.serviceAccount.methodName({ ... });
// await client.issuer.methodName({ ... });
// await client.source.methodName({ ... });
// await client.user.methodName({ ... });
```

### Node.js

```typescript
import { createConnectTransport } from "@connectrpc/connect-node";

const transport = createConnectTransport({
  baseUrl: "https://api.admiral.io",
  httpVersion: "2",
});

const client = createClient(transport);
```

## Available Services

| Service | Property | Description |
|---------|----------|-------------|
| AgentAPI | `client.agent` | Agent service |
| JobAPI | `client.job` | Job service |
| AgentRuntimeAPI | `client.agentRuntime` | AgentRuntime service |
| ApiKeyAPI | `client.apiKey` | ApiKey service |
| ChangeSetAPI | `client.changeSet` | ChangeSet service |
| CredentialAPI | `client.credential` | Credential service |
| EnvironmentAPI | `client.environment` | Environment service |
| HealthcheckAPI | `client.healthcheck` | Healthcheck service |
| HistoryAPI | `client.history` | History service |
| IntegrationAPI | `client.integration` | Integration service |
| InvitationAPI | `client.invitation` | Invitation service |
| OrganizationAPI | `client.organization` | Organization service |
| ProjectAPI | `client.project` | Project service |
| RegistryAPI | `client.registry` | Registry service |
| RunAPI | `client.run` | Run service |
| ServiceAccountAPI | `client.serviceAccount` | ServiceAccount service |
| IssuerAPI | `client.issuer` | Issuer service |
| SourceAPI | `client.source` | Source service |
| UserAPI | `client.user` | User service |

## Example

```typescript
import { createConnectTransport } from "@connectrpc/connect-node";
import { createClient } from "@admiral-io/sdk";

async function main() {
  const transport = createConnectTransport({
    baseUrl: "https://api.admiral.io",
    httpVersion: "2",
  });

  const client = createClient(transport);

  try {
    const response = await client.agent.listMethod({});
    console.log(response);
  } catch (err) {
    console.error("Request failed:", err);
  }
}

main();
```

## Interceptors

Auth, logging, timeouts, and other cross-cutting concerns are configured on the
transport via [Connect interceptors](https://connectrpc.com/docs/web/interceptors/):

```typescript
import type { Interceptor } from "@connectrpc/connect";
import { createConnectTransport } from "@connectrpc/connect-web";
import { createClient } from "@admiral-io/sdk";

const authInterceptor: Interceptor = (next) => async (req) => {
  req.header.set("Authorization", `Bearer ${getToken()}`);
  return next(req);
};

const transport = createConnectTransport({
  baseUrl: "/api",
  interceptors: [authInterceptor],
});

const client = createClient(transport);
```

## Token Validation

Validate Admiral opaque token format (prefix, length, CRC32 checksum) without
a network call:

```typescript
import { validateAuthToken } from "@admiral-io/sdk";

const result = validateAuthToken(token);
if (!result.valid) {
  console.error(result.error);
}
```

A custom `TokenValidator` can be provided for alternative validation strategies:

```typescript
import type { TokenValidator } from "@admiral-io/sdk";

const myValidator: TokenValidator = {
  validate(token: string) {
    // Custom validation logic
    return { valid: token.length > 0 };
  },
};
```

## Requirements

- Node.js >= 22 (for Node.js usage)
- ESM only (no CommonJS support)

## Admiral

[Admiral](https://admiral.io/?utm_source=github&utm_medium=referral&utm_campaign=admiral-sdk-ts) is a control plane for coordinating infrastructure and application delivery across environments. This repository is one of its
[open-source tools](https://github.com/admiral-io).

- [Documentation](https://admiral.io/docs?utm_source=github&utm_medium=referral&utm_campaign=admiral-sdk-ts)
- A bug in this repository: [open an issue](https://github.com/admiral-io/admiral-sdk-ts/issues/new/choose)
- Anything else about Admiral, or not sure where it goes: [admiral-community](https://github.com/admiral-io/admiral-community)
- A security vulnerability: email [security@admiral.io](mailto:security@admiral.io), never a public issue

## License

Apache-2.0 License - see [LICENSE](LICENSE.txt) for details.