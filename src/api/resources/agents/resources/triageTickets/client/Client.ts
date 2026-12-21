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
import { HttpResponsePromise, WithRawResponse } from '../../../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../../../http/utils/supplier';
import { ElevenLabsEnvironment } from '../../../../../../http/environment';
import {
  GetAgentIssuesPageResponseModel,
  getAgentIssuesPageResponseModel,
} from '../../../../../types/GetAgentIssuesPageResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListForWorkspaceTriageTicketsRequest, ListTriageTicketsRequest } from './requests';
import {
  CreateManualIssueRequestModel,
  createManualIssueRequestModelRequest,
} from '../../../../../types/CreateManualIssueRequestModel';
import {
  AgentIssueResponseModel,
  agentIssueResponseModel,
} from '../../../../../types/AgentIssueResponseModel';
import {
  CreateAgentIssueRequestModel,
  createAgentIssueRequestModelRequest,
} from '../../../../../types/CreateAgentIssueRequestModel';
import {
  AssignableUserResponseModel,
  assignableUserResponseModel,
} from '../../../../../types/AssignableUserResponseModel';
import {
  PatchAgentIssueRequestModel,
  patchAgentIssueRequestModelRequest,
} from '../../../../../types/PatchAgentIssueRequestModel';
import {
  AddIssueCommentRequestModel,
  addIssueCommentRequestModelRequest,
} from '../../../../../types/AddIssueCommentRequestModel';
import {
  MergeAgentIssuesRequestModel,
  mergeAgentIssuesRequestModelRequest,
} from '../../../../../types/MergeAgentIssuesRequestModel';
import {
  AddTurnCommentRequestModel,
  addTurnCommentRequestModelRequest,
} from '../../../../../types/AddTurnCommentRequestModel';

export declare namespace TriageTicketsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for TriageTickets operations.
 * Provides methods to interact with TriageTickets-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TriageTicketsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createManualConfig?: Partial<BaseClientOptions>;

  protected listForWorkspaceConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected listAssignableUsersConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected addCommentConfig?: Partial<BaseClientOptions>;

  protected mergeConfig?: Partial<BaseClientOptions>;

  protected addTurnCommentConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for createManual.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateManualConfig(config: Partial<BaseClientOptions>): this {
    this.createManualConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for listForWorkspace.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListForWorkspaceConfig(config: Partial<BaseClientOptions>): this {
    this.listForWorkspaceConfig = config;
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
   * Sets method-level configuration for listAssignableUsers.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListAssignableUsersConfig(config: Partial<BaseClientOptions>): this {
    this.listAssignableUsersConfig = config;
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
   * Sets method-level configuration for addComment.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAddCommentConfig(config: Partial<BaseClientOptions>): this {
    this.addCommentConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for merge.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setMergeConfig(config: Partial<BaseClientOptions>): this {
    this.mergeConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for addTurnComment.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAddTurnCommentConfig(config: Partial<BaseClientOptions>): this {
    this.addTurnCommentConfig = config;
    return this;
  }

  /**
   * List an agent's issues, ordered by most recently created first unless sorted by priority. These are issues about the agent's own performance on a conversation (to work on with Architect), not issues an agent opens for end users.
   * @param {string} agentId -
   * @param {ElevenLabs.agents.ListTriageTicketsRequest} request
   * @param {TriageTicketsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetAgentIssuesPageResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.triageTickets.list("agentId")
   */
  list(
    agentId: string,
    request: ElevenLabs.agents.ListTriageTicketsRequest = {},
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetAgentIssuesPageResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(agentId, request, requestOptions));
  }
  private async __list(
    agentId: string,
    request: ElevenLabs.agents.ListTriageTicketsRequest = {},
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetAgentIssuesPageResponseModel>> {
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
      .setPath('/v1/convai/agents/{agent_id}/triage-tickets')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getAgentIssuesPageResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'conversation_id',
        value: request.conversationId,
      })
      .addQueryParam({
        key: 'status',
        value: request.status,
      })
      .addQueryParam({
        key: 'sources',
        value: request.sources,
      })
      .addQueryParam({
        key: 'priorities',
        value: request.priorities,
      })
      .addQueryParam({
        key: 'sort_by',
        value: request.sortBy,
      })
      .addQueryParam({
        key: 'owner_user_id',
        value: request.ownerUserId,
      })
      .addQueryParam({
        key: 'assignee_user_id',
        value: request.assigneeUserId,
      })
      .addQueryParam({
        key: 'label',
        value: request.label,
      })
      .addQueryParam({
        key: 'merged_into_issue_id',
        value: request.mergedIntoIssueId,
      })
      .addQueryParam({
        key: 'merged_into_ticket_id',
        value: request.mergedIntoTicketId,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetAgentIssuesPageResponseModel>(_request);
  }

  /**
   * Manually raise a follow-up issue against an agent, not tied to any conversation (for example a task like 'add the KB about X'). Without a title, one is derived from the comment. Requires viewer access to the agent.
   * @param {string} agentId -
   * @param {ElevenLabs.CreateManualIssueRequestModel} request
   * @param {TriageTicketsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AgentIssueResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.triageTickets.createManual("agentId", {
   *         qaComment: "qaComment"
   *     })
   */
  createManual(
    agentId: string,
    request: ElevenLabs.CreateManualIssueRequestModel,
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AgentIssueResponseModel> {
    return HttpResponsePromise.fromPromise(this.__createManual(agentId, request, requestOptions));
  }
  private async __createManual(
    agentId: string,
    request: ElevenLabs.CreateManualIssueRequestModel,
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AgentIssueResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.createManualConfig, requestOptions);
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
      .setPath('/v1/convai/agents/{agent_id}/triage-tickets')
      .setRequestSchema(createManualIssueRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: agentIssueResponseModel,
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
    return this.client.callWithRawResponse<ElevenLabs.AgentIssueResponseModel>(_request);
  }

  /**
   * List agent issues across every agent in the workspace, ordered by most recently created first. Use this to build a workspace-wide view (for example, issues assigned to the caller). Supports the same filters, sorting and search as the per-agent endpoint. Issues for agents the caller cannot access are omitted.
   * @param {ElevenLabs.agents.ListForWorkspaceTriageTicketsRequest} request
   * @param {TriageTicketsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetAgentIssuesPageResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.triageTickets.listForWorkspace()
   */
  listForWorkspace(
    request: ElevenLabs.agents.ListForWorkspaceTriageTicketsRequest = {},
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetAgentIssuesPageResponseModel> {
    return HttpResponsePromise.fromPromise(this.__listForWorkspace(request, requestOptions));
  }
  private async __listForWorkspace(
    request: ElevenLabs.agents.ListForWorkspaceTriageTicketsRequest = {},
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetAgentIssuesPageResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.listForWorkspaceConfig, requestOptions);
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
      .setPath('/v1/convai/triage-tickets')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getAgentIssuesPageResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'agent_id',
        value: request.agentId,
      })
      .addQueryParam({
        key: 'conversation_id',
        value: request.conversationId,
      })
      .addQueryParam({
        key: 'status',
        value: request.status,
      })
      .addQueryParam({
        key: 'sources',
        value: request.sources,
      })
      .addQueryParam({
        key: 'priorities',
        value: request.priorities,
      })
      .addQueryParam({
        key: 'sort_by',
        value: request.sortBy,
      })
      .addQueryParam({
        key: 'owner_user_id',
        value: request.ownerUserId,
      })
      .addQueryParam({
        key: 'assignee_user_id',
        value: request.assigneeUserId,
      })
      .addQueryParam({
        key: 'label',
        value: request.label,
      })
      .addQueryParam({
        key: 'merged_into_issue_id',
        value: request.mergedIntoIssueId,
      })
      .addQueryParam({
        key: 'merged_into_ticket_id',
        value: request.mergedIntoTicketId,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetAgentIssuesPageResponseModel>(_request);
  }

  /**
   * Raise an issue about an agent's performance on a conversation, to work on with Architect. Provide an overall comment and/or turn-level comments describing what went wrong.
   * @param {ElevenLabs.CreateAgentIssueRequestModel} request
   * @param {TriageTicketsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AgentIssueResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.triageTickets.create({
   *         conversationId: "conversationId"
   *     })
   */
  create(
    request: ElevenLabs.CreateAgentIssueRequestModel,
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AgentIssueResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.CreateAgentIssueRequestModel,
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AgentIssueResponseModel>> {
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
      .setPath('/v1/convai/triage-tickets')
      .setRequestSchema(createAgentIssueRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: agentIssueResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AgentIssueResponseModel>(_request);
  }

  /**
   * All non-service-account workspace members, each flagged with whether they currently have at least viewer access to the agent. Members without access are included (not filtered out) so the UI can offer them as an assignee and prompt to grant access first.
   * @param {string} agentId -
   * @param {TriageTicketsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AssignableUserResponseModel[]>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.triageTickets.listAssignableUsers("agentId")
   */
  listAssignableUsers(
    agentId: string,
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AssignableUserResponseModel[]> {
    return HttpResponsePromise.fromPromise(this.__listAssignableUsers(agentId, requestOptions));
  }
  private async __listAssignableUsers(
    agentId: string,
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AssignableUserResponseModel[]>> {
    const resolvedConfig = this.getResolvedConfig(this.listAssignableUsersConfig, requestOptions);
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
      .setPath('/v1/convai/agents/{agent_id}/triage-tickets/assignable-users')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.list(assignableUserResponseModel),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AssignableUserResponseModel[]>(_request);
  }

  /**
   * Get an agent issue by ID.
   * @param {string} agentqaTicketId -
   * @param {TriageTicketsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AgentIssueResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.triageTickets.get("agentqaTicketId")
   */
  get(
    agentqaTicketId: string,
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AgentIssueResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(agentqaTicketId, requestOptions));
  }
  private async __get(
    agentqaTicketId: string,
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AgentIssueResponseModel>> {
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
      .setPath('/v1/convai/triage-tickets/{agentqa_ticket_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: agentIssueResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agentqa_ticket_id',
        value: agentqaTicketId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AgentIssueResponseModel>(_request);
  }

  /**
   * Update an agent issue's title, comment, status, priority, labels, and/or assignee. Requires viewer access to the issue's agent.
   * @param {string} agentqaTicketId -
   * @param {ElevenLabs.PatchAgentIssueRequestModel} request
   * @param {TriageTicketsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AgentIssueResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.triageTickets.update("agentqaTicketId", {})
   */
  update(
    agentqaTicketId: string,
    request: ElevenLabs.PatchAgentIssueRequestModel = {},
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AgentIssueResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(agentqaTicketId, request, requestOptions));
  }
  private async __update(
    agentqaTicketId: string,
    request: ElevenLabs.PatchAgentIssueRequestModel = {},
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AgentIssueResponseModel>> {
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
      .setPath('/v1/convai/triage-tickets/{agentqa_ticket_id}')
      .setRequestSchema(patchAgentIssueRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: agentIssueResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agentqa_ticket_id',
        value: agentqaTicketId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AgentIssueResponseModel>(_request);
  }

  /**
   * Delete an agent issue. Restricted to the issue creator or a workspace admin.
   * @param {string} agentqaTicketId -
   * @param {TriageTicketsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.triageTickets.delete("agentqaTicketId")
   */
  delete(
    agentqaTicketId: string,
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__delete(agentqaTicketId, requestOptions));
  }
  private async __delete(
    agentqaTicketId: string,
    requestOptions?: TriageTicketsClient.RequestOptions,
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
      .setPath('/v1/convai/triage-tickets/{agentqa_ticket_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 204,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agentqa_ticket_id',
        value: agentqaTicketId,
      })
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }

  /**
   * Append a comment discussing how to resolve the agent issue. Requires viewer access to the issue's agent.
   * @param {string} agentqaTicketId -
   * @param {ElevenLabs.AddIssueCommentRequestModel} request
   * @param {TriageTicketsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AgentIssueResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.triageTickets.addComment("agentqaTicketId", {
   *         comment: "comment"
   *     })
   */
  addComment(
    agentqaTicketId: string,
    request: ElevenLabs.AddIssueCommentRequestModel,
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AgentIssueResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__addComment(agentqaTicketId, request, requestOptions),
    );
  }
  private async __addComment(
    agentqaTicketId: string,
    request: ElevenLabs.AddIssueCommentRequestModel,
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AgentIssueResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.addCommentConfig, requestOptions);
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
      .setPath('/v1/convai/triage-tickets/{agentqa_ticket_id}/comments')
      .setRequestSchema(addIssueCommentRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: agentIssueResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agentqa_ticket_id',
        value: agentqaTicketId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AgentIssueResponseModel>(_request);
  }

  /**
   * Merge other open issues of the same agent into this pending, in-progress, or resolved one. Their conversations move onto this issue, its priority is raised to the highest among them, and they are kept with status 'merged'. Requires viewer access to the issue's agent.
   * @param {string} agentqaTicketId -
   * @param {ElevenLabs.MergeAgentIssuesRequestModel} request
   * @param {TriageTicketsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AgentIssueResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.triageTickets.merge("agentqaTicketId", {
   *         sourceIssueIds: ["sourceIssueIds"]
   *     })
   */
  merge(
    agentqaTicketId: string,
    request: ElevenLabs.MergeAgentIssuesRequestModel,
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AgentIssueResponseModel> {
    return HttpResponsePromise.fromPromise(this.__merge(agentqaTicketId, request, requestOptions));
  }
  private async __merge(
    agentqaTicketId: string,
    request: ElevenLabs.MergeAgentIssuesRequestModel,
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AgentIssueResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.mergeConfig, requestOptions);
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
      .setPath('/v1/convai/triage-tickets/{agentqa_ticket_id}/merge')
      .setRequestSchema(mergeAgentIssuesRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: agentIssueResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agentqa_ticket_id',
        value: agentqaTicketId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AgentIssueResponseModel>(_request);
  }

  /**
   * Append a turn-level comment to an agent issue. Requires viewer access to the issue's agent.
   * @param {string} agentqaTicketId -
   * @param {ElevenLabs.AddTurnCommentRequestModel} request
   * @param {TriageTicketsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AgentIssueResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.triageTickets.addTurnComment("agentqaTicketId", {
   *         turnIndex: 1,
   *         comment: "comment"
   *     })
   */
  addTurnComment(
    agentqaTicketId: string,
    request: ElevenLabs.AddTurnCommentRequestModel,
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AgentIssueResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__addTurnComment(agentqaTicketId, request, requestOptions),
    );
  }
  private async __addTurnComment(
    agentqaTicketId: string,
    request: ElevenLabs.AddTurnCommentRequestModel,
    requestOptions?: TriageTicketsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AgentIssueResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.addTurnCommentConfig, requestOptions);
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
      .setPath('/v1/convai/triage-tickets/{agentqa_ticket_id}/turn-comments')
      .setRequestSchema(addTurnCommentRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: agentIssueResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agentqa_ticket_id',
        value: agentqaTicketId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AgentIssueResponseModel>(_request);
  }
}
