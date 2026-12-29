import type { Transport, Client as ConnectClient } from "@connectrpc/connect";
import { createClient as createConnectClient } from "@connectrpc/connect";
import { AgentAPI } from "../proto/admiral/api/agent/v1/agent_pb.js";
import { JobAPI } from "../proto/admiral/api/agent/v1/agent_pb.js";
import { AgentRuntimeAPI } from "../proto/admiral/api/agent/v1/agent_pb.js";
import { ApiKeyAPI } from "../proto/admiral/api/apikey/v1/apikey_pb.js";
import { ChangeSetAPI } from "../proto/admiral/api/changeset/v1/changeset_pb.js";
import { CredentialAPI } from "../proto/admiral/api/credential/v1/credential_pb.js";
import { EnvironmentAPI } from "../proto/admiral/api/environment/v1/environment_pb.js";
import { HealthcheckAPI } from "../proto/admiral/api/healthcheck/v1/healthcheck_pb.js";
import { HistoryAPI } from "../proto/admiral/api/history/v1/history_pb.js";
import { IntegrationAPI } from "../proto/admiral/api/integration/v1/integration_pb.js";
import { InvitationAPI } from "../proto/admiral/api/invitation/v1/invitation_pb.js";
import { OrganizationAPI } from "../proto/admiral/api/organization/v1/organization_pb.js";
import { ProjectAPI } from "../proto/admiral/api/project/v1/project_pb.js";
import { RegistryAPI } from "../proto/admiral/api/registry/v1/registry_pb.js";
import { RunAPI } from "../proto/admiral/api/run/v1/run_pb.js";
import { ServiceAccountAPI } from "../proto/admiral/api/serviceaccount/v1/serviceaccount_pb.js";
import { IssuerAPI } from "../proto/admiral/api/serviceaccount/v1/serviceaccount_pb.js";
import { SourceAPI } from "../proto/admiral/api/source/v1/source_pb.js";
import { UserAPI } from "../proto/admiral/api/user/v1/user_pb.js";

// Service client types
type AgentClient = ConnectClient<typeof AgentAPI>;
type JobClient = ConnectClient<typeof JobAPI>;
type AgentRuntimeClient = ConnectClient<typeof AgentRuntimeAPI>;
type ApiKeyClient = ConnectClient<typeof ApiKeyAPI>;
type ChangeSetClient = ConnectClient<typeof ChangeSetAPI>;
type CredentialClient = ConnectClient<typeof CredentialAPI>;
type EnvironmentClient = ConnectClient<typeof EnvironmentAPI>;
type HealthcheckClient = ConnectClient<typeof HealthcheckAPI>;
type HistoryClient = ConnectClient<typeof HistoryAPI>;
type IntegrationClient = ConnectClient<typeof IntegrationAPI>;
type InvitationClient = ConnectClient<typeof InvitationAPI>;
type OrganizationClient = ConnectClient<typeof OrganizationAPI>;
type ProjectClient = ConnectClient<typeof ProjectAPI>;
type RegistryClient = ConnectClient<typeof RegistryAPI>;
type RunClient = ConnectClient<typeof RunAPI>;
type ServiceAccountClient = ConnectClient<typeof ServiceAccountAPI>;
type IssuerClient = ConnectClient<typeof IssuerAPI>;
type SourceClient = ConnectClient<typeof SourceAPI>;
type UserClient = ConnectClient<typeof UserAPI>;

/**
 * Admiral client interface.
 *
 * Service clients are lazily initialized on first access.
 */
export interface Client {
  /** The underlying Connect transport */
  readonly transport: Transport;

  /** Agent service client */
  readonly agent: AgentClient;

  /** Job service client */
  readonly job: JobClient;

  /** AgentRuntime service client */
  readonly agentRuntime: AgentRuntimeClient;

  /** ApiKey service client */
  readonly apiKey: ApiKeyClient;

  /** ChangeSet service client */
  readonly changeSet: ChangeSetClient;

  /** Credential service client */
  readonly credential: CredentialClient;

  /** Environment service client */
  readonly environment: EnvironmentClient;

  /** Healthcheck service client */
  readonly healthcheck: HealthcheckClient;

  /** History service client */
  readonly history: HistoryClient;

  /** Integration service client */
  readonly integration: IntegrationClient;

  /** Invitation service client */
  readonly invitation: InvitationClient;

  /** Organization service client */
  readonly organization: OrganizationClient;

  /** Project service client */
  readonly project: ProjectClient;

  /** Registry service client */
  readonly registry: RegistryClient;

  /** Run service client */
  readonly run: RunClient;

  /** ServiceAccount service client */
  readonly serviceAccount: ServiceAccountClient;

  /** Issuer service client */
  readonly issuer: IssuerClient;

  /** Source service client */
  readonly source: SourceClient;

  /** User service client */
  readonly user: UserClient;
}

/**
 * Creates a new Admiral API client.
 *
 * The caller provides a Connect transport, which determines the runtime
 * environment (browser vs Node.js) and handles concerns like auth, timeouts,
 * and custom headers via interceptors.
 *
 * @param transport - A Connect transport created via `@connectrpc/connect-web`
 *   or `@connectrpc/connect-node`.
 * @returns Client instance with lazily initialized service accessors
 *
 * @example Browser
 * ```typescript
 * import { createConnectTransport } from "@connectrpc/connect-web";
 * import { createClient } from "@admiral-io/sdk";
 *
 * const transport = createConnectTransport({ baseUrl: "/api" });
 * const client = createClient(transport);
 *
 * const resp = await client.agent.agentMethod({});
 * ```
 *
 * @example Node.js
 * ```typescript
 * import { createConnectTransport } from "@connectrpc/connect-node";
 * import { createClient } from "@admiral-io/sdk";
 *
 * const transport = createConnectTransport({
 *   baseUrl: "https://api.admiral.io",
 *   httpVersion: "2",
 * });
 * const client = createClient(transport);
 * ```
 */
export function createClient(transport: Transport): Client {
  // Lazily initialized service clients
  let _agent: AgentClient | undefined;
  let _job: JobClient | undefined;
  let _agentRuntime: AgentRuntimeClient | undefined;
  let _apiKey: ApiKeyClient | undefined;
  let _changeSet: ChangeSetClient | undefined;
  let _credential: CredentialClient | undefined;
  let _environment: EnvironmentClient | undefined;
  let _healthcheck: HealthcheckClient | undefined;
  let _history: HistoryClient | undefined;
  let _integration: IntegrationClient | undefined;
  let _invitation: InvitationClient | undefined;
  let _organization: OrganizationClient | undefined;
  let _project: ProjectClient | undefined;
  let _registry: RegistryClient | undefined;
  let _run: RunClient | undefined;
  let _serviceAccount: ServiceAccountClient | undefined;
  let _issuer: IssuerClient | undefined;
  let _source: SourceClient | undefined;
  let _user: UserClient | undefined;

  return {
    transport,

    get agent() {
      if (!_agent) {
        _agent = createConnectClient(AgentAPI, transport);
      }
      return _agent;
    },

    get job() {
      if (!_job) {
        _job = createConnectClient(JobAPI, transport);
      }
      return _job;
    },

    get agentRuntime() {
      if (!_agentRuntime) {
        _agentRuntime = createConnectClient(AgentRuntimeAPI, transport);
      }
      return _agentRuntime;
    },

    get apiKey() {
      if (!_apiKey) {
        _apiKey = createConnectClient(ApiKeyAPI, transport);
      }
      return _apiKey;
    },

    get changeSet() {
      if (!_changeSet) {
        _changeSet = createConnectClient(ChangeSetAPI, transport);
      }
      return _changeSet;
    },

    get credential() {
      if (!_credential) {
        _credential = createConnectClient(CredentialAPI, transport);
      }
      return _credential;
    },

    get environment() {
      if (!_environment) {
        _environment = createConnectClient(EnvironmentAPI, transport);
      }
      return _environment;
    },

    get healthcheck() {
      if (!_healthcheck) {
        _healthcheck = createConnectClient(HealthcheckAPI, transport);
      }
      return _healthcheck;
    },

    get history() {
      if (!_history) {
        _history = createConnectClient(HistoryAPI, transport);
      }
      return _history;
    },

    get integration() {
      if (!_integration) {
        _integration = createConnectClient(IntegrationAPI, transport);
      }
      return _integration;
    },

    get invitation() {
      if (!_invitation) {
        _invitation = createConnectClient(InvitationAPI, transport);
      }
      return _invitation;
    },

    get organization() {
      if (!_organization) {
        _organization = createConnectClient(OrganizationAPI, transport);
      }
      return _organization;
    },

    get project() {
      if (!_project) {
        _project = createConnectClient(ProjectAPI, transport);
      }
      return _project;
    },

    get registry() {
      if (!_registry) {
        _registry = createConnectClient(RegistryAPI, transport);
      }
      return _registry;
    },

    get run() {
      if (!_run) {
        _run = createConnectClient(RunAPI, transport);
      }
      return _run;
    },

    get serviceAccount() {
      if (!_serviceAccount) {
        _serviceAccount = createConnectClient(ServiceAccountAPI, transport);
      }
      return _serviceAccount;
    },

    get issuer() {
      if (!_issuer) {
        _issuer = createConnectClient(IssuerAPI, transport);
      }
      return _issuer;
    },

    get source() {
      if (!_source) {
        _source = createConnectClient(SourceAPI, transport);
      }
      return _source;
    },

    get user() {
      if (!_user) {
        _user = createConnectClient(UserAPI, transport);
      }
      return _user;
    },
  };
}
