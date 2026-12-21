import * as core from '../../../../core';
import type * as ElevenLabs from '../../..';
import { BaseService } from '../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../http/types';
import { RequestBuilder } from '../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../http/serialization/base-serializer';
import { ElevenLabsError } from '../../../../http/errors/throwable-error';
import { HttpResponsePromise, WithRawResponse } from '../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { ElevenLabsEnvironment } from '../../../../http/environment';
import { bodyCreateAgentV1ConvaiAgentsCreatePostRequest } from '../types/BodyCreateAgentV1ConvaiAgentsCreatePost';
import {
  CreateAgentResponseModel,
  createAgentResponseModel,
} from '../../../types/CreateAgentResponseModel';
import { HttpValidationError } from '../../../types/HttpValidationError';
import {
  BodyCreateAgentV1ConvaiAgentsCreatePost,
  DeleteAgentsRequest,
  GetAgentsRequest,
  ListAgentsRequest,
  UpdateAgentRequest,
} from './requests';
import { GetAgentResponseModel, getAgentResponseModel } from '../../../types/GetAgentResponseModel';
import { updateAgentRequestRequest } from '../types/UpdateAgentRequest';
import {
  GetAgentsPageResponseModel,
  getAgentsPageResponseModel,
} from '../../../types/GetAgentsPageResponseModel';
import {
  BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost,
  bodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePostRequest,
} from '../types/BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost';
import {
  RunAgentTestsRequestModel,
  runAgentTestsRequestModelRequest,
} from '../types/RunAgentTestsRequestModel';
import {
  GetTestSuiteInvocationResponseModel,
  getTestSuiteInvocationResponseModel,
} from '../../../types/GetTestSuiteInvocationResponseModel';
import {
  RagIndexOverviewResponseModel,
  ragIndexOverviewResponseModel,
} from '../../../types/RagIndexOverviewResponseModel';
import {
  RagDocumentIndexesResponseModel,
  ragDocumentIndexesResponseModel,
} from '../../../types/RagDocumentIndexesResponseModel';
import {
  RagDocumentIndexResponseModel,
  ragDocumentIndexResponseModel,
} from '../../../types/RagDocumentIndexResponseModel';
import { AgentsSocket } from './Socket';
import { ReconnectingWebSocket, mergeHeaders } from '../../../../websocket/reconnecting-websocket';
import { RUNTIME } from '../../../../http/utils/runtime';
import { ConversationsClient } from '../resources/conversations/client/Client';
import { SettingsClient } from '../resources/settings/client/Client';
import { DashboardClient } from '../resources/dashboard/client/Client';
import { TwilioClient } from '../resources/twilio/client/Client';
import { ExotelClient } from '../resources/exotel/client/Client';
import { WhatsappClient } from '../resources/whatsapp/client/Client';
import { SummariesClient } from '../resources/summaries/client/Client';
import { KnowledgeBaseClient } from '../resources/knowledgeBase/client/Client';
import { SubagentsClient } from '../resources/subagents/client/Client';
import { WidgetClient } from '../resources/widget/client/Client';
import { LinkClient } from '../resources/link/client/Client';
import { HoldAudioClient } from '../resources/holdAudio/client/Client';
import { LlmUsageClient } from '../resources/llmUsage/client/Client';
import { TestsClient } from '../resources/tests/client/Client';
import { UsersClient } from '../resources/users/client/Client';
import { IssuesClient } from '../resources/issues/client/Client';
import { TriageTicketsClient } from '../resources/triageTickets/client/Client';
import { PhoneNumbersClient } from '../resources/phoneNumbers/client/Client';
import { LlmClient } from '../resources/llm/client/Client';
import { AnalyticsClient } from '../resources/analytics/client/Client';
import { ToolsClient } from '../resources/tools/client/Client';
import { McpServersClient } from '../resources/mcpServers/client/Client';
import { AnalysisItemsClient } from '../resources/analysisItems/client/Client';
import { SecretsClient } from '../resources/secrets/client/Client';
import { BatchCallsClient } from '../resources/batchCalls/client/Client';
import { SipTrunkClient } from '../resources/sipTrunk/client/Client';
import { WhatsappAccountsClient } from '../resources/whatsappAccounts/client/Client';
import { BranchesClient } from '../resources/branches/client/Client';
import { VersionsClient } from '../resources/versions/client/Client';
import { DeploymentsClient } from '../resources/deployments/client/Client';
import { DraftsClient } from '../resources/drafts/client/Client';
import { ProceduresClient } from '../resources/procedures/client/Client';
import { MergeProposalsClient } from '../resources/mergeProposals/client/Client';
import { OutboundCampaignsClient } from '../resources/outboundCampaigns/client/Client';
import { UserMemoryClient } from '../resources/userMemory/client/Client';
import { AgentsUsersClient } from '../resources/agentsUsers/client/Client';
import { RealtimeClient } from '../resources/realtime/client/Client';

export declare namespace AgentsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Agents operations.
 * Provides methods to interact with Agents-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AgentsClient extends BaseService {
  protected _conversations: ConversationsClient | undefined;
  protected _settings: SettingsClient | undefined;
  protected _dashboard: DashboardClient | undefined;
  protected _twilio: TwilioClient | undefined;
  protected _exotel: ExotelClient | undefined;
  protected _whatsapp: WhatsappClient | undefined;
  protected _summaries: SummariesClient | undefined;
  protected _knowledgeBase: KnowledgeBaseClient | undefined;
  protected _subagents: SubagentsClient | undefined;
  protected _widget: WidgetClient | undefined;
  protected _link: LinkClient | undefined;
  protected _holdAudio: HoldAudioClient | undefined;
  protected _llmUsage: LlmUsageClient | undefined;
  protected _tests: TestsClient | undefined;
  protected _users: UsersClient | undefined;
  protected _issues: IssuesClient | undefined;
  protected _triageTickets: TriageTicketsClient | undefined;
  protected _phoneNumbers: PhoneNumbersClient | undefined;
  protected _llm: LlmClient | undefined;
  protected _analytics: AnalyticsClient | undefined;
  protected _tools: ToolsClient | undefined;
  protected _mcpServers: McpServersClient | undefined;
  protected _analysisItems: AnalysisItemsClient | undefined;
  protected _secrets: SecretsClient | undefined;
  protected _batchCalls: BatchCallsClient | undefined;
  protected _sipTrunk: SipTrunkClient | undefined;
  protected _whatsappAccounts: WhatsappAccountsClient | undefined;
  protected _branches: BranchesClient | undefined;
  protected _versions: VersionsClient | undefined;
  protected _deployments: DeploymentsClient | undefined;
  protected _drafts: DraftsClient | undefined;
  protected _procedures: ProceduresClient | undefined;
  protected _mergeProposals: MergeProposalsClient | undefined;
  protected _outboundCampaigns: OutboundCampaignsClient | undefined;
  protected _userMemory: UserMemoryClient | undefined;
  protected _agentsUsers: AgentsUsersClient | undefined;
  protected _realtime: RealtimeClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get conversations(): ConversationsClient {
    return (this._conversations ??= new ConversationsClient(this._options));
  }

  public get settings(): SettingsClient {
    return (this._settings ??= new SettingsClient(this._options));
  }

  public get dashboard(): DashboardClient {
    return (this._dashboard ??= new DashboardClient(this._options));
  }

  public get twilio(): TwilioClient {
    return (this._twilio ??= new TwilioClient(this._options));
  }

  public get exotel(): ExotelClient {
    return (this._exotel ??= new ExotelClient(this._options));
  }

  public get whatsapp(): WhatsappClient {
    return (this._whatsapp ??= new WhatsappClient(this._options));
  }

  public get summaries(): SummariesClient {
    return (this._summaries ??= new SummariesClient(this._options));
  }

  public get knowledgeBase(): KnowledgeBaseClient {
    return (this._knowledgeBase ??= new KnowledgeBaseClient(this._options));
  }

  public get subagents(): SubagentsClient {
    return (this._subagents ??= new SubagentsClient(this._options));
  }

  public get widget(): WidgetClient {
    return (this._widget ??= new WidgetClient(this._options));
  }

  public get link(): LinkClient {
    return (this._link ??= new LinkClient(this._options));
  }

  public get holdAudio(): HoldAudioClient {
    return (this._holdAudio ??= new HoldAudioClient(this._options));
  }

  public get llmUsage(): LlmUsageClient {
    return (this._llmUsage ??= new LlmUsageClient(this._options));
  }

  public get tests(): TestsClient {
    return (this._tests ??= new TestsClient(this._options));
  }

  public get users(): UsersClient {
    return (this._users ??= new UsersClient(this._options));
  }

  public get issues(): IssuesClient {
    return (this._issues ??= new IssuesClient(this._options));
  }

  public get triageTickets(): TriageTicketsClient {
    return (this._triageTickets ??= new TriageTicketsClient(this._options));
  }

  public get phoneNumbers(): PhoneNumbersClient {
    return (this._phoneNumbers ??= new PhoneNumbersClient(this._options));
  }

  public get llm(): LlmClient {
    return (this._llm ??= new LlmClient(this._options));
  }

  public get analytics(): AnalyticsClient {
    return (this._analytics ??= new AnalyticsClient(this._options));
  }

  public get tools(): ToolsClient {
    return (this._tools ??= new ToolsClient(this._options));
  }

  public get mcpServers(): McpServersClient {
    return (this._mcpServers ??= new McpServersClient(this._options));
  }

  public get analysisItems(): AnalysisItemsClient {
    return (this._analysisItems ??= new AnalysisItemsClient(this._options));
  }

  public get secrets(): SecretsClient {
    return (this._secrets ??= new SecretsClient(this._options));
  }

  public get batchCalls(): BatchCallsClient {
    return (this._batchCalls ??= new BatchCallsClient(this._options));
  }

  public get sipTrunk(): SipTrunkClient {
    return (this._sipTrunk ??= new SipTrunkClient(this._options));
  }

  public get whatsappAccounts(): WhatsappAccountsClient {
    return (this._whatsappAccounts ??= new WhatsappAccountsClient(this._options));
  }

  public get branches(): BranchesClient {
    return (this._branches ??= new BranchesClient(this._options));
  }

  public get versions(): VersionsClient {
    return (this._versions ??= new VersionsClient(this._options));
  }

  public get deployments(): DeploymentsClient {
    return (this._deployments ??= new DeploymentsClient(this._options));
  }

  public get drafts(): DraftsClient {
    return (this._drafts ??= new DraftsClient(this._options));
  }

  public get procedures(): ProceduresClient {
    return (this._procedures ??= new ProceduresClient(this._options));
  }

  public get mergeProposals(): MergeProposalsClient {
    return (this._mergeProposals ??= new MergeProposalsClient(this._options));
  }

  public get outboundCampaigns(): OutboundCampaignsClient {
    return (this._outboundCampaigns ??= new OutboundCampaignsClient(this._options));
  }

  public get userMemory(): UserMemoryClient {
    return (this._userMemory ??= new UserMemoryClient(this._options));
  }

  public get agentsUsers(): AgentsUsersClient {
    return (this._agentsUsers ??= new AgentsUsersClient(this._options));
  }

  public get realtime(): RealtimeClient {
    return (this._realtime ??= new RealtimeClient(this._options));
  }

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected listConfig?: Partial<BaseClientOptions>;

  protected duplicateConfig?: Partial<BaseClientOptions>;

  protected runTestsConfig?: Partial<BaseClientOptions>;

  protected ragIndexOverviewConfig?: Partial<BaseClientOptions>;

  protected getDocumentRagIndexesConfig?: Partial<BaseClientOptions>;

  protected deleteDocumentRagIndexConfig?: Partial<BaseClientOptions>;

  protected v1ConvaiConversationConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for create.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateConfig(config: Partial<BaseClientOptions>): this {
    this.createConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for get.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetConfig(config: Partial<BaseClientOptions>): this {
    this.getConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for update.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.updateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for list.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListConfig(config: Partial<BaseClientOptions>): this {
    this.listConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for duplicate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDuplicateConfig(config: Partial<BaseClientOptions>): this {
    this.duplicateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for runTests.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRunTestsConfig(config: Partial<BaseClientOptions>): this {
    this.runTestsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for ragIndexOverview.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRagIndexOverviewConfig(config: Partial<BaseClientOptions>): this {
    this.ragIndexOverviewConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getDocumentRagIndexes.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetDocumentRagIndexesConfig(config: Partial<BaseClientOptions>): this {
    this.getDocumentRagIndexesConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for deleteDocumentRagIndex.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteDocumentRagIndexConfig(config: Partial<BaseClientOptions>): this {
    this.deleteDocumentRagIndexConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for v1ConvaiConversation.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setV1ConvaiConversationConfig(config: Partial<BaseClientOptions>): this {
    this.v1ConvaiConversationConfig = config;
    return this;
  }

  /**
   * Create an agent from a config object
   * @param {ElevenLabs.BodyCreateAgentV1ConvaiAgentsCreatePost} request
   * @param {AgentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CreateAgentResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.create({
   *         conversationConfig: {}
   *     })
   */
  create(
    request: ElevenLabs.BodyCreateAgentV1ConvaiAgentsCreatePost,
    requestOptions?: AgentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CreateAgentResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.BodyCreateAgentV1ConvaiAgentsCreatePost,
    requestOptions?: AgentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CreateAgentResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.createConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'xi-api-key': resolvedConfig.apiKey ?? process.env?.['ELEVENLABS_API_KEY'],
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/v1/convai/agents/create')
      .setRequestSchema(bodyCreateAgentV1ConvaiAgentsCreatePostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: createAgentResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'enable_versioning',
        value: request.enableVersioning,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        conversationConfig: request.conversationConfig,
        platformSettings: request.platformSettings,
        workflow: request.workflow,
        name: request.name,
        tags: request.tags,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CreateAgentResponseModel>(_request);
  }

  /**
   * Retrieve config for an agent
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {ElevenLabs.GetAgentsRequest} request
   * @param {AgentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetAgentResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.get("agent_3701k3ttaq12ewp8b7qv5rfyszkz")
   */
  get(
    agentId: string,
    request: ElevenLabs.GetAgentsRequest = {},
    requestOptions?: AgentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetAgentResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(agentId, request, requestOptions));
  }
  private async __get(
    agentId: string,
    request: ElevenLabs.GetAgentsRequest = {},
    requestOptions?: AgentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetAgentResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'xi-api-key': resolvedConfig.apiKey ?? process.env?.['ELEVENLABS_API_KEY'],
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/v1/convai/agents/{agent_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getAgentResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addQueryParam({
        key: 'version_id',
        value: request.versionId,
      })
      .addQueryParam({
        key: 'branch_id',
        value: request.branchId,
      })
      .addQueryParam({
        key: 'include_procedure_generated_workflow_elements',
        value: request.includeProcedureGeneratedWorkflowElements,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetAgentResponseModel>(_request);
  }

  /**
   * Patches an Agent settings
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {ElevenLabs.UpdateAgentRequest} request
   * @param {AgentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetAgentResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.update("agent_3701k3ttaq12ewp8b7qv5rfyszkz")
   */
  update(
    agentId: string,
    request: ElevenLabs.UpdateAgentRequest = {},
    requestOptions?: AgentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetAgentResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(agentId, request, requestOptions));
  }
  private async __update(
    agentId: string,
    request: ElevenLabs.UpdateAgentRequest = {},
    requestOptions?: AgentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetAgentResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.updateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'xi-api-key': resolvedConfig.apiKey ?? process.env?.['ELEVENLABS_API_KEY'],
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('PATCH')
      .setPath('/v1/convai/agents/{agent_id}')
      .setRequestSchema(updateAgentRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getAgentResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addQueryParam({
        key: 'enable_versioning_if_not_enabled',
        value: request.enableVersioningIfNotEnabled,
      })
      .addQueryParam({
        key: 'branch_id',
        value: request.branchId,
      })
      .addQueryParam({
        key: 'include_procedure_generated_workflow_elements',
        value: request.includeProcedureGeneratedWorkflowElements,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        conversationConfig: request.conversationConfig,
        platformSettings: request.platformSettings,
        workflow: request.workflow,
        name: request.name,
        tags: request.tags,
        versionDescription: request.versionDescription,
        procedures: request.procedures,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetAgentResponseModel>(_request);
  }

  /**
   * Delete an agent
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {ElevenLabs.DeleteAgentsRequest} request
   * @param {AgentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.delete("agent_3701k3ttaq12ewp8b7qv5rfyszkz")
   */
  delete(
    agentId: string,
    request: ElevenLabs.DeleteAgentsRequest = {},
    requestOptions?: AgentsClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__delete(agentId, request, requestOptions));
  }
  private async __delete(
    agentId: string,
    request: ElevenLabs.DeleteAgentsRequest = {},
    requestOptions?: AgentsClient.RequestOptions,
  ): Promise<WithRawResponse<void>> {
    const resolvedConfig = this.getResolvedConfig(this.deleteConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'xi-api-key': resolvedConfig.apiKey ?? process.env?.['ELEVENLABS_API_KEY'],
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('DELETE')
      .setPath('/v1/convai/agents/{agent_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 200,
      })
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 204,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addQueryParam({
        key: 'force',
        value: request.force,
      })
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }

  /**
   * Returns a list of your agents and their metadata.
   * @param {ElevenLabs.ListAgentsRequest} request
   * @param {AgentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetAgentsPageResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.list()
   */
  list(
    request: ElevenLabs.ListAgentsRequest = {},
    requestOptions?: AgentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetAgentsPageResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.ListAgentsRequest = {},
    requestOptions?: AgentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetAgentsPageResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.listConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'xi-api-key': resolvedConfig.apiKey ?? process.env?.['ELEVENLABS_API_KEY'],
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/v1/convai/agents')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getAgentsPageResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'archived',
        value: request.archived,
      })
      .addQueryParam({
        key: 'show_only_owned_agents',
        value: request.showOnlyOwnedAgents,
      })
      .addQueryParam({
        key: 'created_by_user_id',
        value: request.createdByUserId,
      })
      .addQueryParam({
        key: 'tags',
        value: request.tags,
      })
      .addQueryParam({
        key: 'sort_direction',
        value: request.sortDirection,
      })
      .addQueryParam({
        key: 'sort_by',
        value: request.sortBy,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetAgentsPageResponseModel>(_request);
  }

  /**
   * Create a new agent by duplicating an existing one. The new agent gets a copy of every unarchived branch of the source agent, each with the same name and description and starting from the latest version on that branch. The live traffic split is copied onto the new branches, with any share held by a branch that was not copied moved to main. Version history, drafts, archived branches, past traffic splits and experiments are not copied.
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {ElevenLabs.BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost} request
   * @param {AgentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CreateAgentResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.duplicate("agent_3701k3ttaq12ewp8b7qv5rfyszkz", {})
   */
  duplicate(
    agentId: string,
    request: ElevenLabs.BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost = {},
    requestOptions?: AgentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CreateAgentResponseModel> {
    return HttpResponsePromise.fromPromise(this.__duplicate(agentId, request, requestOptions));
  }
  private async __duplicate(
    agentId: string,
    request: ElevenLabs.BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost = {},
    requestOptions?: AgentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CreateAgentResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.duplicateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'xi-api-key': resolvedConfig.apiKey ?? process.env?.['ELEVENLABS_API_KEY'],
      ...resolvedConfig.headers,
    });
    const _request = await (async () => {
      let _requestBuilder = new RequestBuilder()
        .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
        .setBaseUrl(resolvedBaseUrl)
        .setMethod('POST')
        .setPath('/v1/convai/agents/{agent_id}/duplicate')
        .setRequestSchema(bodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePostRequest)
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: createAgentResponseModel,
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([422])
        .addPathParam({
          key: 'agent_id',
          value: agentId,
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.CreateAgentResponseModel>(_request);
  }

  /**
   * Run selected tests on the agent with provided configuration. If the agent configuration is provided, it will be used to override default agent configuration.
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {ElevenLabs.RunAgentTestsRequestModel} request
   * @param {AgentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetTestSuiteInvocationResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.runTests("agent_3701k3ttaq12ewp8b7qv5rfyszkz", {
   *         tests: [{
   *             testId: "testId"
   *         }]
   *     })
   */
  runTests(
    agentId: string,
    request: ElevenLabs.RunAgentTestsRequestModel,
    requestOptions?: AgentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetTestSuiteInvocationResponseModel> {
    return HttpResponsePromise.fromPromise(this.__runTests(agentId, request, requestOptions));
  }
  private async __runTests(
    agentId: string,
    request: ElevenLabs.RunAgentTestsRequestModel,
    requestOptions?: AgentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetTestSuiteInvocationResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.runTestsConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'xi-api-key': resolvedConfig.apiKey ?? process.env?.['ELEVENLABS_API_KEY'],
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/v1/convai/agents/{agent_id}/run-tests')
      .setRequestSchema(runAgentTestsRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getTestSuiteInvocationResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetTestSuiteInvocationResponseModel>(
      _request,
    );
  }

  /**
   * Provides total size and other information of RAG indexes used by knowledgebase documents
   * @param {AgentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.RagIndexOverviewResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.ragIndexOverview()
   */
  ragIndexOverview(
    requestOptions?: AgentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.RagIndexOverviewResponseModel> {
    return HttpResponsePromise.fromPromise(this.__ragIndexOverview(requestOptions));
  }
  private async __ragIndexOverview(
    requestOptions?: AgentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.RagIndexOverviewResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.ragIndexOverviewConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'xi-api-key': resolvedConfig.apiKey ?? process.env?.['ELEVENLABS_API_KEY'],
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/v1/convai/knowledge-base/rag-index')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: ragIndexOverviewResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .build();
    return this.client.callWithRawResponse<ElevenLabs.RagIndexOverviewResponseModel>(_request);
  }

  /**
   * Provides information about all RAG indexes of the specified knowledgebase document.
   * @param {string} documentationId - The id of a document from the knowledge base. This is returned on document addition.
   * @param {AgentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.RagDocumentIndexesResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.getDocumentRagIndexes("21m00Tcm4TlvDq8ikWAM")
   */
  getDocumentRagIndexes(
    documentationId: string,
    requestOptions?: AgentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.RagDocumentIndexesResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__getDocumentRagIndexes(documentationId, requestOptions),
    );
  }
  private async __getDocumentRagIndexes(
    documentationId: string,
    requestOptions?: AgentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.RagDocumentIndexesResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getDocumentRagIndexesConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'xi-api-key': resolvedConfig.apiKey ?? process.env?.['ELEVENLABS_API_KEY'],
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/v1/convai/knowledge-base/{documentation_id}/rag-index')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: ragDocumentIndexesResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'documentation_id',
        value: documentationId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.RagDocumentIndexesResponseModel>(_request);
  }

  /**
   * Delete RAG index for the knowledgebase document.
   * @param {string} documentationId - The id of a document from the knowledge base. This is returned on document addition.
   * @param {string} ragIndexId - The id of RAG index of document from the knowledge base.
   * @param {AgentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.RagDocumentIndexResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.deleteDocumentRagIndex("21m00Tcm4TlvDq8ikWAM", "21m00Tcm4TlvDq8ikWAM")
   */
  deleteDocumentRagIndex(
    documentationId: string,
    ragIndexId: string,
    requestOptions?: AgentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.RagDocumentIndexResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__deleteDocumentRagIndex(documentationId, ragIndexId, requestOptions),
    );
  }
  private async __deleteDocumentRagIndex(
    documentationId: string,
    ragIndexId: string,
    requestOptions?: AgentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.RagDocumentIndexResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(
      this.deleteDocumentRagIndexConfig,
      requestOptions,
    );
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'xi-api-key': resolvedConfig.apiKey ?? process.env?.['ELEVENLABS_API_KEY'],
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('DELETE')
      .setPath('/v1/convai/knowledge-base/{documentation_id}/rag-index/{rag_index_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: ragDocumentIndexResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'documentation_id',
        value: documentationId,
      })
      .addPathParam({
        key: 'rag_index_id',
        value: ragIndexId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.RagDocumentIndexResponseModel>(_request);
  }

  public async conversation(args: AgentsSocket.ConnectArgs): Promise<AgentsSocket> {
    const {
      agentId,
      protocols,
      queryParams,
      headers,
      debug,
      reconnectAttempts,
      connectionTimeoutInSeconds,
      abortSignal,
      shouldReconnect,
    } = args;
    const config = this.getResolvedConfig(this.v1ConvaiConversationConfig);
    const baseUrl =
      (await Supplier.get(config.baseUrl)) ??
      (await Supplier.get(config.environment)) ??
      ElevenLabsEnvironment.Production;
    if (!baseUrl) {
      throw new Error('Cannot connect: no baseUrl or environment configured');
    }
    const endpoint = '/v1/convai/conversation';
    const socket = new ReconnectingWebSocket({
      url: baseUrl + endpoint,
      protocols: protocols ?? [],
      queryParameters: {
        agent_id: agentId,
        ...queryParams,
      },
      headers: mergeHeaders(
        {
          'X-Fern-Language': 'JavaScript',
          'X-Fern-SDK-Name': '@elevenlabs/elevenlabs-js',
          'X-Fern-SDK-Version': '3.0.909',
          'User-Agent': '@elevenlabs/elevenlabs-js/3.0.909',
          'X-Fern-Runtime': RUNTIME.type,
          ...(RUNTIME.version !== undefined ? { 'X-Fern-Runtime-Version': RUNTIME.version } : {}),
        },
        {
          'xi-api-key': (await Supplier.get(config.apiKey)) ?? process.env?.['ELEVENLABS_API_KEY'],
        },
        config.headers,
        headers,
      ),
      options: {
        debug: debug ?? false,
        maxRetries: reconnectAttempts ?? 30,
        connectionTimeout:
          connectionTimeoutInSeconds != null ? connectionTimeoutInSeconds * 1000 : undefined,
        shouldReconnect,
      },
      abortSignal,
    });
    return new AgentsSocket({
      socket,
      validateResponses: config.validation?.responseValidation ?? true,
    });
  }
}
