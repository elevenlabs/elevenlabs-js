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
  PaginatedResultAgentMergeProposalResponse,
  paginatedResultAgentMergeProposalResponse,
} from '../../../../../types/PaginatedResultAgentMergeProposalResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListMergeProposalsRequest } from './requests';
import {
  BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost,
  bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostRequest,
} from '../types/BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost';
import {
  CreateAgentMergeProposalResponseModel,
  createAgentMergeProposalResponseModel,
} from '../../../../../types/CreateAgentMergeProposalResponseModel';
import {
  AgentMergeProposalResponse,
  agentMergeProposalResponse,
} from '../../../../../types/AgentMergeProposalResponse';
import {
  BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch,
  updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchRequest,
} from '../types/BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch';
import {
  BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost,
  aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPostRequest,
} from '../types/BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost';
import {
  BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost,
  aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPostRequest,
} from '../types/BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost';
import {
  BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost,
  aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostRequest,
} from '../types/BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost';

export declare namespace MergeProposalsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for MergeProposals operations.
 * Provides methods to interact with MergeProposals-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class MergeProposalsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected submitReviewConfig?: Partial<BaseClientOptions>;

  protected addCommentConfig?: Partial<BaseClientOptions>;

  protected mergeConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for submitReview.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSubmitReviewConfig(config: Partial<BaseClientOptions>): this {
    this.submitReviewConfig = config;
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
   * List the proposals for an agent, newest first.
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {ElevenLabs.agents.ListMergeProposalsRequest} request
   * @param {MergeProposalsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.PaginatedResultAgentMergeProposalResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mergeProposals.list("agent_3701k3ttaq12ewp8b7qv5rfyszkz")
   */
  list(
    agentId: string,
    request: ElevenLabs.agents.ListMergeProposalsRequest = {},
    requestOptions?: MergeProposalsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.PaginatedResultAgentMergeProposalResponse> {
    return HttpResponsePromise.fromPromise(this.__list(agentId, request, requestOptions));
  }
  private async __list(
    agentId: string,
    request: ElevenLabs.agents.ListMergeProposalsRequest = {},
    requestOptions?: MergeProposalsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.PaginatedResultAgentMergeProposalResponse>> {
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
      .setPath('/v1/convai/agents/{agent_id}/merge-proposals')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: paginatedResultAgentMergeProposalResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addQueryParam({
        key: 'status',
        value: request.status,
      })
      .addQueryParam({
        key: 'source_branch_id',
        value: request.sourceBranchId,
      })
      .addQueryParam({
        key: 'target_branch_id',
        value: request.targetBranchId,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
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
    return this.client.callWithRawResponse<ElevenLabs.PaginatedResultAgentMergeProposalResponse>(
      _request,
    );
  }

  /**
   * Create a request to merge a source branch into a target branch. Callers with only propose access can open a proposal from a branch they own into its parent. Merging requires write access to the target branch.
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {ElevenLabs.agents.BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost} request
   * @param {MergeProposalsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CreateAgentMergeProposalResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mergeProposals.create("agent_3701k3ttaq12ewp8b7qv5rfyszkz", {
   *         sourceBranchId: "sourceBranchId",
   *         targetBranchId: "targetBranchId",
   *         title: "title"
   *     })
   */
  create(
    agentId: string,
    request: ElevenLabs.agents.BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost,
    requestOptions?: MergeProposalsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CreateAgentMergeProposalResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(agentId, request, requestOptions));
  }
  private async __create(
    agentId: string,
    request: ElevenLabs.agents.BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost,
    requestOptions?: MergeProposalsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CreateAgentMergeProposalResponseModel>> {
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
      .setPath('/v1/convai/agents/{agent_id}/merge-proposals')
      .setRequestSchema(bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: createAgentMergeProposalResponseModel,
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
    return this.client.callWithRawResponse<ElevenLabs.CreateAgentMergeProposalResponseModel>(
      _request,
    );
  }

  /**
   * Get a single merge_proposal.
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {string} mergeProposalId - Unique identifier for the merge_proposal.
   * @param {MergeProposalsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AgentMergeProposalResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mergeProposals.get("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtmprop_8901k4t9z5defmb8vh3e9361y7nj")
   */
  get(
    agentId: string,
    mergeProposalId: string,
    requestOptions?: MergeProposalsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AgentMergeProposalResponse> {
    return HttpResponsePromise.fromPromise(this.__get(agentId, mergeProposalId, requestOptions));
  }
  private async __get(
    agentId: string,
    mergeProposalId: string,
    requestOptions?: MergeProposalsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AgentMergeProposalResponse>> {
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
      .setPath('/v1/convai/agents/{agent_id}/merge-proposals/{merge_proposal_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: agentMergeProposalResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addPathParam({
        key: 'merge_proposal_id',
        value: mergeProposalId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AgentMergeProposalResponse>(_request);
  }

  /**
   * Edit an open merge_proposal's title or description, or close it. The author closing it is recorded as withdrawn; anyone else as rejected.
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {string} mergeProposalId - Unique identifier for the merge_proposal.
   * @param {ElevenLabs.agents.BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch} request
   * @param {MergeProposalsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AgentMergeProposalResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mergeProposals.update("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtmprop_8901k4t9z5defmb8vh3e9361y7nj", {})
   */
  update(
    agentId: string,
    mergeProposalId: string,
    request: ElevenLabs.agents.BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch = {},
    requestOptions?: MergeProposalsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AgentMergeProposalResponse> {
    return HttpResponsePromise.fromPromise(
      this.__update(agentId, mergeProposalId, request, requestOptions),
    );
  }
  private async __update(
    agentId: string,
    mergeProposalId: string,
    request: ElevenLabs.agents.BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch = {},
    requestOptions?: MergeProposalsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AgentMergeProposalResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.updateConfig, requestOptions);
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
        .setMethod('PATCH')
        .setPath('/v1/convai/agents/{agent_id}/merge-proposals/{merge_proposal_id}')
        .setRequestSchema(
          updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchRequest,
        )
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: agentMergeProposalResponse,
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([422])
        .addPathParam({
          key: 'agent_id',
          value: agentId,
        })
        .addPathParam({
          key: 'merge_proposal_id',
          value: mergeProposalId,
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.AgentMergeProposalResponse>(_request);
  }

  /**
   * Approve a merge_proposal or request changes on it. A user's latest review replaces their previous one. Non-admins need an approval from another user before the merge is allowed.
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {string} mergeProposalId - Unique identifier for the merge_proposal.
   * @param {ElevenLabs.agents.BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost} request
   * @param {MergeProposalsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AgentMergeProposalResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mergeProposals.submitReview("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtmprop_8901k4t9z5defmb8vh3e9361y7nj", {
   *         state: "approved"
   *     })
   */
  submitReview(
    agentId: string,
    mergeProposalId: string,
    request: ElevenLabs.agents.BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost,
    requestOptions?: MergeProposalsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AgentMergeProposalResponse> {
    return HttpResponsePromise.fromPromise(
      this.__submitReview(agentId, mergeProposalId, request, requestOptions),
    );
  }
  private async __submitReview(
    agentId: string,
    mergeProposalId: string,
    request: ElevenLabs.agents.BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost,
    requestOptions?: MergeProposalsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AgentMergeProposalResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.submitReviewConfig, requestOptions);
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
      .setPath('/v1/convai/agents/{agent_id}/merge-proposals/{merge_proposal_id}/reviews')
      .setRequestSchema(
        aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPostRequest,
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: agentMergeProposalResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addPathParam({
        key: 'merge_proposal_id',
        value: mergeProposalId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AgentMergeProposalResponse>(_request);
  }

  /**
   * Leave a comment on a merge_proposal without recording a review verdict. Unlike reviews, comments accumulate and can still be added once the merge_proposal is merged or closed.
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {string} mergeProposalId - Unique identifier for the merge_proposal.
   * @param {ElevenLabs.agents.BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost} request
   * @param {MergeProposalsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AgentMergeProposalResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mergeProposals.addComment("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtmprop_8901k4t9z5defmb8vh3e9361y7nj", {
   *         body: "body"
   *     })
   */
  addComment(
    agentId: string,
    mergeProposalId: string,
    request: ElevenLabs.agents.BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost,
    requestOptions?: MergeProposalsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AgentMergeProposalResponse> {
    return HttpResponsePromise.fromPromise(
      this.__addComment(agentId, mergeProposalId, request, requestOptions),
    );
  }
  private async __addComment(
    agentId: string,
    mergeProposalId: string,
    request: ElevenLabs.agents.BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost,
    requestOptions?: MergeProposalsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AgentMergeProposalResponse>> {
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
      .setPath('/v1/convai/agents/{agent_id}/merge-proposals/{merge_proposal_id}/comments')
      .setRequestSchema(
        aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPostRequest,
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: agentMergeProposalResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addPathParam({
        key: 'merge_proposal_id',
        value: mergeProposalId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AgentMergeProposalResponse>(_request);
  }

  /**
   * Execute the merge. The caller must have write access to the target branch (admins only, for a protected branch), so this is where a reviewer approves and merges a request opened by someone who could not.
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {string} mergeProposalId - Unique identifier for the merge_proposal.
   * @param {ElevenLabs.agents.BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost} request
   * @param {MergeProposalsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AgentMergeProposalResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mergeProposals.merge("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtmprop_8901k4t9z5defmb8vh3e9361y7nj", {})
   */
  merge(
    agentId: string,
    mergeProposalId: string,
    request: ElevenLabs.agents.BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost = {},
    requestOptions?: MergeProposalsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AgentMergeProposalResponse> {
    return HttpResponsePromise.fromPromise(
      this.__merge(agentId, mergeProposalId, request, requestOptions),
    );
  }
  private async __merge(
    agentId: string,
    mergeProposalId: string,
    request: ElevenLabs.agents.BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost = {},
    requestOptions?: MergeProposalsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AgentMergeProposalResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.mergeConfig, requestOptions);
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
        .setPath('/v1/convai/agents/{agent_id}/merge-proposals/{merge_proposal_id}/merge')
        .setRequestSchema(
          aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostRequest,
        )
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: agentMergeProposalResponse,
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([422])
        .addPathParam({
          key: 'agent_id',
          value: agentId,
        })
        .addPathParam({
          key: 'merge_proposal_id',
          value: mergeProposalId,
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.AgentMergeProposalResponse>(_request);
  }
}
