import * as core from '../../../../../../core';
import type * as ElevenLabs from '../../../../..';
import { BaseService } from '../../../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../../../http/types';
import { RequestBuilder } from '../../../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../../../http/serialization/base-serializer';
import { ElevenLabsError } from '../../../../../../http/errors/throwable-error';
import { SseStream as Stream } from '../../../../../../http/utils/sse-stream';
import { HttpResponsePromise, WithRawResponse } from '../../../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../../../http/utils/supplier';
import { ElevenLabsEnvironment } from '../../../../../../http/environment';
import {
  ConversationSignedUrlResponseModel,
  conversationSignedUrlResponseModel,
} from '../../../../../types/ConversationSignedUrlResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  GetConversationsRequest,
  GetSignedUrlConversationsRequest,
  GetSipMessagesConversationsRequest,
  GetSummaryConversationsRequest,
  GetWebrtcTokenConversationsRequest,
  ListConversationsRequest,
  ResolveConversationsRequest,
  StreamTurnEventsConversationsRequest,
} from './requests';
import { TokenResponseModel, tokenResponseModel } from '../../../../../types/TokenResponseModel';
import {
  GetConversationsPageResponseModel,
  getConversationsPageResponseModel,
} from '../../../../../types/GetConversationsPageResponseModel';
import {
  CreateAgentConversationRequest,
  createAgentConversationRequestRequest,
} from '../types/CreateAgentConversationRequest';
import {
  CreateAgentConversationResponse,
  createAgentConversationResponse,
} from '../../../../../types/CreateAgentConversationResponse';
import {
  GetConversationResponseModel,
  getConversationResponseModel,
} from '../../../../../types/GetConversationResponseModel';
import {
  GetConversationSummaryResponseModel,
  getConversationSummaryResponseModel,
} from '../../../../../types/GetConversationSummaryResponseModel';
import {
  GetSipLogMessagesResponse,
  getSipLogMessagesResponse,
} from '../../../../../types/GetSipLogMessagesResponse';
import {
  SendConversationMessageRequest,
  sendConversationMessageRequestRequest,
} from '../types/SendConversationMessageRequest';
import { ConversationTurn, conversationTurn } from '../../../../../types/ConversationTurn';
import {
  SendConversationMessageStreamRequest,
  sendConversationMessageStreamRequestRequest,
} from '../types/SendConversationMessageStreamRequest';
import { StreamEnvelope, streamEnvelope } from '../../../../../types/StreamEnvelope';
import {
  StopConversationTurnRequest,
  stopConversationTurnRequestRequest,
} from '../../../../../types/StopConversationTurnRequest';
import { AudioClient } from '../resources/audio/client/Client';
import { FilesClient } from '../resources/files/client/Client';
import { FeedbackClient } from '../resources/feedback/client/Client';
import { MessagesClient } from '../resources/messages/client/Client';
import { TagsClient } from '../resources/tags/client/Client';
import { TopicsClient } from '../resources/topics/client/Client';
import { AnalysisClient } from '../resources/analysis/client/Client';

export declare namespace ConversationsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Conversations operations.
 * Provides methods to interact with Conversations-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ConversationsClient extends BaseService {
  protected _audio: AudioClient | undefined;
  protected _files: FilesClient | undefined;
  protected _feedback: FeedbackClient | undefined;
  protected _messages: MessagesClient | undefined;
  protected _tags: TagsClient | undefined;
  protected _topics: TopicsClient | undefined;
  protected _analysis: AnalysisClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get audio(): AudioClient {
    return (this._audio ??= new AudioClient(this._options));
  }

  public get files(): FilesClient {
    return (this._files ??= new FilesClient(this._options));
  }

  public get feedback(): FeedbackClient {
    return (this._feedback ??= new FeedbackClient(this._options));
  }

  public get messages(): MessagesClient {
    return (this._messages ??= new MessagesClient(this._options));
  }

  public get tags(): TagsClient {
    return (this._tags ??= new TagsClient(this._options));
  }

  public get topics(): TopicsClient {
    return (this._topics ??= new TopicsClient(this._options));
  }

  public get analysis(): AnalysisClient {
    return (this._analysis ??= new AnalysisClient(this._options));
  }

  protected getSignedUrlConfig?: Partial<BaseClientOptions>;

  protected getWebrtcTokenConfig?: Partial<BaseClientOptions>;

  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected resolveConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected getSummaryConfig?: Partial<BaseClientOptions>;

  protected getSipMessagesConfig?: Partial<BaseClientOptions>;

  protected sendMessageConfig?: Partial<BaseClientOptions>;

  protected sendMessageStreamConfig?: Partial<BaseClientOptions>;

  protected getTurnConfig?: Partial<BaseClientOptions>;

  protected stopTurnConfig?: Partial<BaseClientOptions>;

  protected streamTurnEventsConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for getSignedUrl.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetSignedUrlConfig(config: Partial<BaseClientOptions>): this {
    this.getSignedUrlConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getWebrtcToken.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetWebrtcTokenConfig(config: Partial<BaseClientOptions>): this {
    this.getWebrtcTokenConfig = config;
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
   * Sets method-level configuration for create.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateConfig(config: Partial<BaseClientOptions>): this {
    this.createConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for resolve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setResolveConfig(config: Partial<BaseClientOptions>): this {
    this.resolveConfig = config;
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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getSummary.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetSummaryConfig(config: Partial<BaseClientOptions>): this {
    this.getSummaryConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getSipMessages.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetSipMessagesConfig(config: Partial<BaseClientOptions>): this {
    this.getSipMessagesConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for sendMessage.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSendMessageConfig(config: Partial<BaseClientOptions>): this {
    this.sendMessageConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for sendMessageStream.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSendMessageStreamConfig(config: Partial<BaseClientOptions>): this {
    this.sendMessageStreamConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getTurn.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetTurnConfig(config: Partial<BaseClientOptions>): this {
    this.getTurnConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for stopTurn.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setStopTurnConfig(config: Partial<BaseClientOptions>): this {
    this.stopTurnConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for streamTurnEvents.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setStreamTurnEventsConfig(config: Partial<BaseClientOptions>): this {
    this.streamTurnEventsConfig = config;
    return this;
  }

  /**
   * Get a signed url to start a conversation with an agent with an agent that requires authorization
   * @param {ElevenLabs.agents.GetSignedUrlConversationsRequest} request
   * @param {ConversationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ConversationSignedUrlResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.getSignedUrl({
   *         agentId: "agent_3701k3ttaq12ewp8b7qv5rfyszkz"
   *     })
   */
  getSignedUrl(
    request: ElevenLabs.agents.GetSignedUrlConversationsRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ConversationSignedUrlResponseModel> {
    return HttpResponsePromise.fromPromise(this.__getSignedUrl(request, requestOptions));
  }
  private async __getSignedUrl(
    request: ElevenLabs.agents.GetSignedUrlConversationsRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ConversationSignedUrlResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getSignedUrlConfig, requestOptions);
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
      .setPath('/v1/convai/conversation/get-signed-url')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: conversationSignedUrlResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'agent_id',
        value: request.agentId,
      })
      .addQueryParam({
        key: 'include_conversation_id',
        value: request.includeConversationId,
      })
      .addQueryParam({
        key: 'branch_id',
        value: request.branchId,
      })
      .addQueryParam({
        key: 'version_id',
        value: request.versionId,
      })
      .addQueryParam({
        key: 'environment',
        value: request.environment,
      })
      .addQueryParam({
        key: 'debug_events_request',
        value: request.debugEventsRequest,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ConversationSignedUrlResponseModel>(_request);
  }

  /**
   * Get a WebRTC session token for real-time communication.
   * @param {ElevenLabs.agents.GetWebrtcTokenConversationsRequest} request
   * @param {ConversationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.TokenResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.getWebrtcToken({
   *         agentId: "agent_3701k3ttaq12ewp8b7qv5rfyszkz"
   *     })
   */
  getWebrtcToken(
    request: ElevenLabs.agents.GetWebrtcTokenConversationsRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.TokenResponseModel> {
    return HttpResponsePromise.fromPromise(this.__getWebrtcToken(request, requestOptions));
  }
  private async __getWebrtcToken(
    request: ElevenLabs.agents.GetWebrtcTokenConversationsRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.TokenResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getWebrtcTokenConfig, requestOptions);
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
      .setPath('/v1/convai/conversation/token')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: tokenResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'agent_id',
        value: request.agentId,
      })
      .addQueryParam({
        key: 'participant_name',
        value: request.participantName,
      })
      .addQueryParam({
        key: 'branch_id',
        value: request.branchId,
      })
      .addQueryParam({
        key: 'version_id',
        value: request.versionId,
      })
      .addQueryParam({
        key: 'environment',
        value: request.environment,
      })
      .addQueryParam({
        key: 'debug_events_request',
        value: request.debugEventsRequest,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.TokenResponseModel>(_request);
  }

  /**
   * Get all conversations of agents that user owns. With option to restrict to a specific agent.
   * @param {ElevenLabs.agents.ListConversationsRequest} request
   * @param {ConversationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetConversationsPageResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.list()
   */
  list(
    request: ElevenLabs.agents.ListConversationsRequest = {},
    requestOptions?: ConversationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetConversationsPageResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.agents.ListConversationsRequest = {},
    requestOptions?: ConversationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetConversationsPageResponseModel>> {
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
      .setPath('/v1/convai/conversations')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getConversationsPageResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'agent_id',
        value: request.agentId,
      })
      .addQueryParam({
        key: 'visited_agent_ids',
        value: request.visitedAgentIds,
      })
      .addQueryParam({
        key: 'visited_agent_branch_ids',
        value: request.visitedAgentBranchIds,
      })
      .addQueryParam({
        key: 'triggered_procedure_ids',
        value: request.triggeredProcedureIds,
      })
      .addQueryParam({
        key: 'call_successful',
        value: request.callSuccessful,
      })
      .addQueryParam({
        key: 'call_start_before_unix',
        value: request.callStartBeforeUnix,
      })
      .addQueryParam({
        key: 'call_start_after_unix',
        value: request.callStartAfterUnix,
      })
      .addQueryParam({
        key: 'call_duration_min_secs',
        value: request.callDurationMinSecs,
      })
      .addQueryParam({
        key: 'call_duration_max_secs',
        value: request.callDurationMaxSecs,
      })
      .addQueryParam({
        key: 'rating_max',
        value: request.ratingMax,
      })
      .addQueryParam({
        key: 'rating_min',
        value: request.ratingMin,
      })
      .addQueryParam({
        key: 'has_feedback_comment',
        value: request.hasFeedbackComment,
      })
      .addQueryParam({
        key: 'user_id',
        value: request.userId,
      })
      .addQueryParam({
        key: 'evaluation_params',
        value: request.evaluationParams,
      })
      .addQueryParam({
        key: 'data_collection_params',
        value: request.dataCollectionParams,
      })
      .addQueryParam({
        key: 'dynamic_variable_params',
        value: request.dynamicVariableParams,
      })
      .addQueryParam({
        key: 'data_collection_filter',
        value: request.dataCollectionFilter,
      })
      .addQueryParam({
        key: 'dynamic_variable_filter',
        value: request.dynamicVariableFilter,
      })
      .addQueryParam({
        key: 'data_collection_ids',
        value: request.dataCollectionIds,
      })
      .addQueryParam({
        key: 'evaluation_criteria_ids',
        value: request.evaluationCriteriaIds,
      })
      .addQueryParam({
        key: 'tool_names',
        value: request.toolNames,
      })
      .addQueryParam({
        key: 'tool_names_successful',
        value: request.toolNamesSuccessful,
      })
      .addQueryParam({
        key: 'tool_names_errored',
        value: request.toolNamesErrored,
      })
      .addQueryParam({
        key: 'tool_ids',
        value: request.toolIds,
      })
      .addQueryParam({
        key: 'tool_ids_successful',
        value: request.toolIdsSuccessful,
      })
      .addQueryParam({
        key: 'tool_ids_errored',
        value: request.toolIdsErrored,
      })
      .addQueryParam({
        key: 'include_invalid_tool_calls',
        value: request.includeInvalidToolCalls,
      })
      .addQueryParam({
        key: 'main_languages',
        value: request.mainLanguages,
      })
      .addQueryParam({
        key: 'phone_number_ids',
        value: request.phoneNumberIds,
      })
      .addQueryParam({
        key: 'whatsapp_phone_number_ids',
        value: request.whatsappPhoneNumberIds,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'summary_mode',
        value: request.summaryMode,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'conversation_initiation_source',
        value: request.conversationInitiationSource,
      })
      .addQueryParam({
        key: 'text_only',
        value: request.textOnly,
      })
      .addQueryParam({
        key: 'conversation_product_type',
        value: request.conversationProductType,
      })
      .addQueryParam({
        key: 'branch_id',
        value: request.branchId,
      })
      .addQueryParam({
        key: 'version_id',
        value: request.versionId,
      })
      .addQueryParam({
        key: 'parent_conversation_id',
        value: request.parentConversationId,
      })
      .addQueryParam({
        key: 'topic_ids',
        value: request.topicIds,
      })
      .addQueryParam({
        key: 'exclude_statuses',
        value: request.excludeStatuses,
      })
      .addQueryParam({
        key: 'tag_ids',
        value: request.tagIds,
      })
      .addQueryParam({
        key: 'workflow_node_entered_id',
        value: request.workflowNodeEnteredId,
      })
      .addQueryParam({
        key: 'termination_reasons',
        value: request.terminationReasons,
      })
      .addQueryParam({
        key: 'guardrail_types',
        value: request.guardrailTypes,
      })
      .addQueryParam({
        key: 'custom_guardrail_names',
        value: request.customGuardrailNames,
      })
      .addQueryParam({
        key: 'sort_direction',
        value: request.sortDirection,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetConversationsPageResponseModel>(_request);
  }

  /**
   * Create a text conversation with an agent. This does not run the agent, and the agent sends no first message. This endpoint is in alpha and may change.
   * @param {ElevenLabs.agents.CreateAgentConversationRequest} request
   * @param {ConversationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CreateAgentConversationResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.create({
   *         agent: {
   *             type: "persisted",
   *             agentId: "agentId"
   *         }
   *     })
   */
  create(
    request: ElevenLabs.agents.CreateAgentConversationRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CreateAgentConversationResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.agents.CreateAgentConversationRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CreateAgentConversationResponse>> {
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
      .setPath('/v1/convai/conversations')
      .setRequestSchema(createAgentConversationRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: createAgentConversationResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CreateAgentConversationResponse>(_request);
  }

  /**
   * Resolve a conversation URL (a Slack message URL or a Zendesk ticket URL) to the deterministic conversation ID for the given agent, then confirm the conversation exists.
   * @param {ElevenLabs.agents.ResolveConversationsRequest} request
   * @param {ConversationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetConversationResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.resolve({
   *         agentId: "agent_3701k3ttaq12ewp8b7qv5rfyszkz",
   *         reference: "https://your-domain.zendesk.com/agent/tickets/12345"
   *     })
   */
  resolve(
    request: ElevenLabs.agents.ResolveConversationsRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetConversationResponseModel> {
    return HttpResponsePromise.fromPromise(this.__resolve(request, requestOptions));
  }
  private async __resolve(
    request: ElevenLabs.agents.ResolveConversationsRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetConversationResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.resolveConfig, requestOptions);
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
      .setPath('/v1/convai/conversations/resolve')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getConversationResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'agent_id',
        value: request.agentId,
      })
      .addQueryParam({
        key: 'reference',
        value: request.reference,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetConversationResponseModel>(_request);
  }

  /**
   * Get the details of a particular conversation
   * @param {string} conversationId - The id of the conversation you're taking the action on.
   * @param {ElevenLabs.agents.GetConversationsRequest} request
   * @param {ConversationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetConversationResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.get("21m00Tcm4TlvDq8ikWAM")
   */
  get(
    conversationId: string,
    request: ElevenLabs.agents.GetConversationsRequest = {},
    requestOptions?: ConversationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetConversationResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(conversationId, request, requestOptions));
  }
  private async __get(
    conversationId: string,
    request: ElevenLabs.agents.GetConversationsRequest = {},
    requestOptions?: ConversationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetConversationResponseModel>> {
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
      .setPath('/v1/convai/conversations/{conversation_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getConversationResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_id',
        value: conversationId,
      })
      .addQueryParam({
        key: 'format',
        value: request.format,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetConversationResponseModel>(_request);
  }

  /**
   * Delete a particular conversation
   * @param {string} conversationId - The id of the conversation you're taking the action on.
   * @param {ConversationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.delete("21m00Tcm4TlvDq8ikWAM")
   */
  delete(
    conversationId: string,
    requestOptions?: ConversationsClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__delete(conversationId, requestOptions));
  }
  private async __delete(
    conversationId: string,
    requestOptions?: ConversationsClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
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
      .setPath('/v1/convai/conversations/{conversation_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_id',
        value: conversationId,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }

  /**
   * Get a lightweight summary of a conversation: its title, the generated transcript summary, whether the call was successful, and — only when the conversation is short — the plain chat messages. Tool calls, tool results, and contextual updates are omitted so the response stays small. Use this instead of the full conversation endpoint when you only need the gist (e.g. an agent reading many conversations); use GET /v1/convai/conversations/{conversation_id} when you need the full transcript with tool calls and contextual updates.
   * @param {string} conversationId - The id of the conversation you're taking the action on.
   * @param {ElevenLabs.agents.GetSummaryConversationsRequest} request
   * @param {ConversationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetConversationSummaryResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.getSummary("21m00Tcm4TlvDq8ikWAM")
   */
  getSummary(
    conversationId: string,
    request: ElevenLabs.agents.GetSummaryConversationsRequest = {},
    requestOptions?: ConversationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetConversationSummaryResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__getSummary(conversationId, request, requestOptions),
    );
  }
  private async __getSummary(
    conversationId: string,
    request: ElevenLabs.agents.GetSummaryConversationsRequest = {},
    requestOptions?: ConversationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetConversationSummaryResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getSummaryConfig, requestOptions);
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
      .setPath('/v1/convai/conversations/{conversation_id}/summary')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getConversationSummaryResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_id',
        value: conversationId,
      })
      .addQueryParam({
        key: 'max_messages',
        value: request.maxMessages,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetConversationSummaryResponseModel>(
      _request,
    );
  }

  /**
   * Get SIP messages associated with a conversation's phone call
   * @param {string} conversationId - The id of the conversation you're taking the action on.
   * @param {ElevenLabs.agents.GetSipMessagesConversationsRequest} request
   * @param {ConversationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetSipLogMessagesResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.getSipMessages("21m00Tcm4TlvDq8ikWAM")
   */
  getSipMessages(
    conversationId: string,
    request: ElevenLabs.agents.GetSipMessagesConversationsRequest = {},
    requestOptions?: ConversationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetSipLogMessagesResponse> {
    return HttpResponsePromise.fromPromise(
      this.__getSipMessages(conversationId, request, requestOptions),
    );
  }
  private async __getSipMessages(
    conversationId: string,
    request: ElevenLabs.agents.GetSipMessagesConversationsRequest = {},
    requestOptions?: ConversationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetSipLogMessagesResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getSipMessagesConfig, requestOptions);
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
      .setPath('/v1/convai/conversations/{conversation_id}/sip-messages')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getSipLogMessagesResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_id',
        value: conversationId,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetSipLogMessagesResponse>(_request);
  }

  /**
   * Send input to a conversation, and wait until the agent finishes or waits on client tool results. With `background` set to true, the endpoint returns 202 when the server admits the turn. Then stream the turn's events with `Last-Event-ID` set to the `stream_cursor`. This endpoint is in alpha and may change.
   * @param {string} conversationId - The Conversation ID
   * @param {ElevenLabs.agents.SendConversationMessageRequest} request
   * @param {ConversationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ConversationTurn>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.sendMessage("conversationId", {
   *         input: [{
   *             type: "user_message",
   *             content: [{}]
   *         }]
   *     })
   */
  sendMessage(
    conversationId: string,
    request: ElevenLabs.agents.SendConversationMessageRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ConversationTurn> {
    return HttpResponsePromise.fromPromise(
      this.__sendMessage(conversationId, request, requestOptions),
    );
  }
  private async __sendMessage(
    conversationId: string,
    request: ElevenLabs.agents.SendConversationMessageRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ConversationTurn>> {
    const resolvedConfig = this.getResolvedConfig(this.sendMessageConfig, requestOptions);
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
      .setPath('/v1/convai/conversations/{conversation_id}/messages')
      .setRequestSchema(sendConversationMessageRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: conversationTurn,
        contentType: ContentType.Json,
        status: 200,
      })
      .addResponse({
        schema: conversationTurn,
        contentType: ContentType.Json,
        status: 202,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_id',
        value: conversationId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ConversationTurn>(_request);
  }

  /**
   * Send input to a conversation, and stream the events of the request as server-sent events. The last event is `stream_ended`, which has the outcome of the turn. This endpoint is in alpha and may change.
   * @param {string} conversationId - The Conversation ID
   * @param {SendConversationMessageStreamRequest} request
   * @param {ConversationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Stream<StreamEnvelope>>} - Server-sent events. Each event has the stream cursor as its `id`, the event type as its `event`, and a stream envelope as its `data`.
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.sendMessageStream("conversationId", {
   *         input: [{
   *             type: "user_message",
   *             content: [{}]
   *         }]
   *     })
   */
  public sendMessageStream(
    conversationId: string,
    request: SendConversationMessageStreamRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): HttpResponsePromise<Stream<StreamEnvelope>> {
    return HttpResponsePromise.fromPromise(
      this.__sendMessageStream(conversationId, request, requestOptions),
    );
  }
  private async __sendMessageStream(
    conversationId: string,
    request: SendConversationMessageStreamRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): Promise<WithRawResponse<Stream<StreamEnvelope>>> {
    const resolvedConfig = this.getResolvedConfig(this.sendMessageStreamConfig, requestOptions);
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
      .setPath('/v1/convai/conversations/{conversation_id}/messages/stream')
      .setRequestSchema(sendConversationMessageStreamRequestRequest)
      .setEventShape({ type: 'sse' })
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: streamEnvelope,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_id',
        value: conversationId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addHeaderParam({ key: 'Accept', value: 'text/event-stream' })
      .addBody(request)
      .build();
    return this.client.openStream<StreamEnvelope>(_request);
  }

  /**
   * Get the status and output of a turn. The status comes from the stored transcript, so a turn that failed after the agent started can show as completed. Only the `stream_ended` event has the real outcome. This endpoint is in alpha and may change.
   * @param {string} conversationId - The Conversation ID
   * @param {string} turnId - The Turn ID
   * @param {ConversationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ConversationTurn>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.getTurn("conversationId", "turnId")
   */
  getTurn(
    conversationId: string,
    turnId: string,
    requestOptions?: ConversationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ConversationTurn> {
    return HttpResponsePromise.fromPromise(this.__getTurn(conversationId, turnId, requestOptions));
  }
  private async __getTurn(
    conversationId: string,
    turnId: string,
    requestOptions?: ConversationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ConversationTurn>> {
    const resolvedConfig = this.getResolvedConfig(this.getTurnConfig, requestOptions);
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
      .setPath('/v1/convai/conversations/{conversation_id}/turns/{turn_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: conversationTurn,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_id',
        value: conversationId,
      })
      .addPathParam({
        key: 'turn_id',
        value: turnId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ConversationTurn>(_request);
  }

  /**
   * Stop the latest turn of a conversation, and wait until it ends. The turn then has the `interrupted` status, or its own status if it ended before the stop. If the turn does not end in time, the endpoint returns 202 and `in_progress`. This endpoint is in alpha and may change.
   * @param {string} conversationId - The Conversation ID
   * @param {ElevenLabs.StopConversationTurnRequest} request
   * @param {ConversationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ConversationTurn>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.stopTurn("conversationId", {})
   */
  stopTurn(
    conversationId: string,
    request?: ElevenLabs.StopConversationTurnRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ConversationTurn> {
    return HttpResponsePromise.fromPromise(
      this.__stopTurn(conversationId, request, requestOptions),
    );
  }
  private async __stopTurn(
    conversationId: string,
    request?: ElevenLabs.StopConversationTurnRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ConversationTurn>> {
    const resolvedConfig = this.getResolvedConfig(this.stopTurnConfig, requestOptions);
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
        .setPath('/v1/convai/conversations/{conversation_id}/stop')
        .setRequestSchema(stopConversationTurnRequestRequest)
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: conversationTurn,
          contentType: ContentType.Json,
          status: 200,
        })
        .addResponse({
          schema: conversationTurn,
          contentType: ContentType.Json,
          status: 202,
        })
        .setDeclaredErrorStatuses([422])
        .addPathParam({
          key: 'conversation_id',
          value: conversationId,
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.ConversationTurn>(_request);
  }

  /**
   * Stream the events of a turn as server-sent events. Send `Last-Event-ID` to resume after an event. The server keeps events for about an hour. This endpoint is in alpha and may change.
   * @param {string} conversationId - The Conversation ID
   * @param {string} turnId - The Turn ID
   * @param {StreamTurnEventsConversationsRequest} request
   * @param {ConversationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Stream<StreamEnvelope>>} - Server-sent events. Each event has the stream cursor as its `id`, the event type as its `event`, and a stream envelope as its `data`.
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.streamTurnEvents("conversationId", "turnId")
   */
  public streamTurnEvents(
    conversationId: string,
    turnId: string,
    request: StreamTurnEventsConversationsRequest = {},
    requestOptions?: ConversationsClient.RequestOptions,
  ): HttpResponsePromise<Stream<StreamEnvelope>> {
    return HttpResponsePromise.fromPromise(
      this.__streamTurnEvents(conversationId, turnId, request, requestOptions),
    );
  }
  private async __streamTurnEvents(
    conversationId: string,
    turnId: string,
    request: StreamTurnEventsConversationsRequest = {},
    requestOptions?: ConversationsClient.RequestOptions,
  ): Promise<WithRawResponse<Stream<StreamEnvelope>>> {
    const resolvedConfig = this.getResolvedConfig(this.streamTurnEventsConfig, requestOptions);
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
      .setPath('/v1/convai/conversations/{conversation_id}/turns/{turn_id}/events')
      .setRequestSchema(core.serialization.unknown())
      .setEventShape({ type: 'sse' })
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: streamEnvelope,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_id',
        value: conversationId,
      })
      .addPathParam({
        key: 'turn_id',
        value: turnId,
      })
      .addHeaderParam({
        key: 'Last-Event-ID',
        value: request.lastEventId,
      })
      .addHeaderParam({ key: 'Accept', value: 'text/event-stream' })
      .build();
    return this.client.openStream<StreamEnvelope>(_request);
  }
}
