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
  ListResponseAgentBranchSummary,
  listResponseAgentBranchSummary,
} from '../../../../../types/ListResponseAgentBranchSummary';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost,
  BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost,
  ListBranchesRequest,
  PreviewMergeBranchesRequest,
  PreviewRebaseBranchesRequest,
} from './requests';
import {
  BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost,
  bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostRequest,
} from '../types/BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost';
import {
  CreateAgentBranchResponseModel,
  createAgentBranchResponseModel,
} from '../../../../../types/CreateAgentBranchResponseModel';
import { AgentBranchResponse, agentBranchResponse } from '../../../../../types/AgentBranchResponse';
import {
  BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch,
  bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchRequest,
} from '../types/BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch';
import {
  MergePreviewResponseModel,
  mergePreviewResponseModel,
} from '../../../../../types/MergePreviewResponseModel';
import { aBranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostRequest } from '../types/BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost';
import { bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostRequest } from '../types/BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost';
import {
  BodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost,
  bodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPostRequest,
} from '../types/BodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost';

export declare namespace BranchesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Branches operations.
 * Provides methods to interact with Branches-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class BranchesClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected previewMergeConfig?: Partial<BaseClientOptions>;

  protected mergeConfig?: Partial<BaseClientOptions>;

  protected previewRebaseConfig?: Partial<BaseClientOptions>;

  protected rebaseConfig?: Partial<BaseClientOptions>;

  protected revertConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for previewMerge.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setPreviewMergeConfig(config: Partial<BaseClientOptions>): this {
    this.previewMergeConfig = config;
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
   * Sets method-level configuration for previewRebase.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setPreviewRebaseConfig(config: Partial<BaseClientOptions>): this {
    this.previewRebaseConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for rebase.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRebaseConfig(config: Partial<BaseClientOptions>): this {
    this.rebaseConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for revert.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRevertConfig(config: Partial<BaseClientOptions>): this {
    this.revertConfig = config;
    return this;
  }

  /**
   * Returns a list of branches an agent has
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {ElevenLabs.agents.ListBranchesRequest} request
   * @param {BranchesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ListResponseAgentBranchSummary>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.branches.list("agent_3701k3ttaq12ewp8b7qv5rfyszkz")
   */
  list(
    agentId: string,
    request: ElevenLabs.agents.ListBranchesRequest = {},
    requestOptions?: BranchesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ListResponseAgentBranchSummary> {
    return HttpResponsePromise.fromPromise(this.__list(agentId, request, requestOptions));
  }
  private async __list(
    agentId: string,
    request: ElevenLabs.agents.ListBranchesRequest = {},
    requestOptions?: BranchesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ListResponseAgentBranchSummary>> {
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
      .setPath('/v1/convai/agents/{agent_id}/branches')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: listResponseAgentBranchSummary,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addQueryParam({
        key: 'include_archived',
        value: request.includeArchived,
      })
      .addQueryParam({
        key: 'limit',
        value: request.limit,
      })
      .addQueryParam({
        key: 'page',
        value: request.page,
      })
      .addQueryParam({
        key: 'include_commit_status',
        value: request.includeCommitStatus,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ListResponseAgentBranchSummary>(_request);
  }

  /**
   * Create a new branch from a given version of any branch
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {ElevenLabs.agents.BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost} request
   * @param {BranchesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CreateAgentBranchResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.branches.create("agent_3701k3ttaq12ewp8b7qv5rfyszkz", {
   *         parentVersionId: "parentVersionId",
   *         name: "name",
   *         description: "description"
   *     })
   */
  create(
    agentId: string,
    request: ElevenLabs.agents.BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost,
    requestOptions?: BranchesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CreateAgentBranchResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(agentId, request, requestOptions));
  }
  private async __create(
    agentId: string,
    request: ElevenLabs.agents.BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost,
    requestOptions?: BranchesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CreateAgentBranchResponseModel>> {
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
      .setPath('/v1/convai/agents/{agent_id}/branches')
      .setRequestSchema(bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: createAgentBranchResponseModel,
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
    return this.client.callWithRawResponse<ElevenLabs.CreateAgentBranchResponseModel>(_request);
  }

  /**
   * Get information about a single agent branch
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {string} branchId - Unique identifier for the branch.
   * @param {BranchesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AgentBranchResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.branches.get("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtbranch_0901k4aafjxxfxt93gd841r7tv5t")
   */
  get(
    agentId: string,
    branchId: string,
    requestOptions?: BranchesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AgentBranchResponse> {
    return HttpResponsePromise.fromPromise(this.__get(agentId, branchId, requestOptions));
  }
  private async __get(
    agentId: string,
    branchId: string,
    requestOptions?: BranchesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AgentBranchResponse>> {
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
      .setPath('/v1/convai/agents/{agent_id}/branches/{branch_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: agentBranchResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addPathParam({
        key: 'branch_id',
        value: branchId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AgentBranchResponse>(_request);
  }

  /**
   * Update agent branch properties such as name, description, archiving status, protection level, auto-rebase, and the branch it is kept in sync with
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {string} branchId - Unique identifier for the branch.
   * @param {ElevenLabs.agents.BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch} request
   * @param {BranchesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AgentBranchResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.branches.update("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtbranch_0901k4aafjxxfxt93gd841r7tv5t", {})
   */
  update(
    agentId: string,
    branchId: string,
    request: ElevenLabs.agents.BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch = {},
    requestOptions?: BranchesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AgentBranchResponse> {
    return HttpResponsePromise.fromPromise(
      this.__update(agentId, branchId, request, requestOptions),
    );
  }
  private async __update(
    agentId: string,
    branchId: string,
    request: ElevenLabs.agents.BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch = {},
    requestOptions?: BranchesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AgentBranchResponse>> {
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
        .setPath('/v1/convai/agents/{agent_id}/branches/{branch_id}')
        .setRequestSchema(bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchRequest)
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: agentBranchResponse,
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([422])
        .addPathParam({
          key: 'agent_id',
          value: agentId,
        })
        .addPathParam({
          key: 'branch_id',
          value: branchId,
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.AgentBranchResponse>(_request);
  }

  /**
   * Returns the result of merging the source branch into the target branch without performing the merge. When `conflicts` is not empty, the merge itself is rejected unless `conflict_resolutions` settles every conflict or `force` is set; until then the returned configuration shows one side of each conflict only as a placeholder.
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {string} sourceBranchId - Unique identifier for the source branch to merge from.
   * @param {ElevenLabs.agents.PreviewMergeBranchesRequest} request
   * @param {BranchesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.MergePreviewResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.branches.previewMerge("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtbrch_8901k4t9z5defmb8vh3e9361y7nj", {
   *         targetBranchId: "agtbrch_8901k4t9z5defmb8vh3e9361y7nj"
   *     })
   */
  previewMerge(
    agentId: string,
    sourceBranchId: string,
    request: ElevenLabs.agents.PreviewMergeBranchesRequest,
    requestOptions?: BranchesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.MergePreviewResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__previewMerge(agentId, sourceBranchId, request, requestOptions),
    );
  }
  private async __previewMerge(
    agentId: string,
    sourceBranchId: string,
    request: ElevenLabs.agents.PreviewMergeBranchesRequest,
    requestOptions?: BranchesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.MergePreviewResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.previewMergeConfig, requestOptions);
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
      .setPath('/v1/convai/agents/{agent_id}/branches/{source_branch_id}/merge-preview')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: mergePreviewResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addPathParam({
        key: 'source_branch_id',
        value: sourceBranchId,
      })
      .addQueryParam({
        key: 'target_branch_id',
        value: request.targetBranchId,
      })
      .addQueryParam({
        key: 'force',
        value: request.force,
      })
      .addQueryParam({
        key: 'include_procedure_generated_workflow_elements',
        value: request.includeProcedureGeneratedWorkflowElements,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.MergePreviewResponseModel>(_request);
  }

  /**
   * Merge a branch into a target branch. If both branches changed the same field, the merge returns 409 unless `conflict_resolutions` settles every conflict the merge preview reports, or `force` is set.
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {string} sourceBranchId - Unique identifier for the source branch to merge from.
   * @param {ElevenLabs.agents.BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost} request
   * @param {BranchesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.branches.merge("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtbrch_8901k4t9z5defmb8vh3e9361y7nj", {
   *         targetBranchId: "agtbrch_8901k4t9z5defmb8vh3e9361y7nj"
   *     })
   */
  merge(
    agentId: string,
    sourceBranchId: string,
    request: ElevenLabs.agents.BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost,
    requestOptions?: BranchesClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(
      this.__merge(agentId, sourceBranchId, request, requestOptions),
    );
  }
  private async __merge(
    agentId: string,
    sourceBranchId: string,
    request: ElevenLabs.agents.BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost,
    requestOptions?: BranchesClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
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
      .setPath('/v1/convai/agents/{agent_id}/branches/{source_branch_id}/merge')
      .setRequestSchema(
        aBranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostRequest,
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addPathParam({
        key: 'source_branch_id',
        value: sourceBranchId,
      })
      .addQueryParam({
        key: 'target_branch_id',
        value: request.targetBranchId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        archiveSourceBranch: request.archiveSourceBranch,
        force: request.force,
        conflictResolutions: request.conflictResolutions,
        sourceTipId: request.sourceTipId,
        targetTipId: request.targetTipId,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }

  /**
   * Returns the result of pulling changes from a source branch (defaults to main) into the given branch without performing it. When `conflicts` is not empty, the rebase itself is rejected unless `conflict_resolutions` settles every conflict; until then the returned configuration keeps the given branch's side of each conflict.
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {string} branchId - Unique identifier for the source branch to merge from.
   * @param {ElevenLabs.agents.PreviewRebaseBranchesRequest} request
   * @param {BranchesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.MergePreviewResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.branches.previewRebase("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtbrch_8901k4t9z5defmb8vh3e9361y7nj")
   */
  previewRebase(
    agentId: string,
    branchId: string,
    request: ElevenLabs.agents.PreviewRebaseBranchesRequest = {},
    requestOptions?: BranchesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.MergePreviewResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__previewRebase(agentId, branchId, request, requestOptions),
    );
  }
  private async __previewRebase(
    agentId: string,
    branchId: string,
    request: ElevenLabs.agents.PreviewRebaseBranchesRequest = {},
    requestOptions?: BranchesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.MergePreviewResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.previewRebaseConfig, requestOptions);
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
      .setPath('/v1/convai/agents/{agent_id}/branches/{branch_id}/rebase-preview')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: mergePreviewResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addPathParam({
        key: 'branch_id',
        value: branchId,
      })
      .addQueryParam({
        key: 'source_branch_id',
        value: request.sourceBranchId,
      })
      .addQueryParam({
        key: 'include_procedure_generated_workflow_elements',
        value: request.includeProcedureGeneratedWorkflowElements,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.MergePreviewResponseModel>(_request);
  }

  /**
   * Pull changes from a source branch (defaults to main) into this branch as a new version. If both branches changed the same field, the rebase returns 409 unless `conflict_resolutions` settles every conflict the rebase preview reports. Callers with only propose access can pull into their own branch from its parent branch (their default source).
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {string} branchId - Unique identifier for the source branch to merge from.
   * @param {ElevenLabs.agents.BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost} request
   * @param {BranchesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.branches.rebase("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtbrch_8901k4t9z5defmb8vh3e9361y7nj")
   */
  rebase(
    agentId: string,
    branchId: string,
    request: ElevenLabs.agents.BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost = {},
    requestOptions?: BranchesClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(
      this.__rebase(agentId, branchId, request, requestOptions),
    );
  }
  private async __rebase(
    agentId: string,
    branchId: string,
    request: ElevenLabs.agents.BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost = {},
    requestOptions?: BranchesClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
    const resolvedConfig = this.getResolvedConfig(this.rebaseConfig, requestOptions);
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
      .setPath('/v1/convai/agents/{agent_id}/branches/{branch_id}/rebase')
      .setRequestSchema(
        bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostRequest,
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addPathParam({
        key: 'branch_id',
        value: branchId,
      })
      .addQueryParam({
        key: 'source_branch_id',
        value: request.sourceBranchId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        conflictResolutions: request.conflictResolutions,
        branchTipId: request.branchTipId,
        sourceTipId: request.sourceTipId,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }

  /**
   * Commit a new version on the branch with the content of an earlier version of the agent. The request fails with 409 if the branch tip is no longer `expected_tip_version_id`.
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {string} branchId - Unique identifier for the branch.
   * @param {ElevenLabs.agents.BodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost} request
   * @param {BranchesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.branches.revert("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtbrch_8901k4t9z5defmb8vh3e9361y7nj", {
   *         versionId: "agtvrsn_0901k4aafjxxfxt93gd841r7tv5t",
   *         expectedTipVersionId: "agtvrsn_0901k4aafjxxfxt93gd841r7tv5t"
   *     })
   */
  revert(
    agentId: string,
    branchId: string,
    request: ElevenLabs.agents.BodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost,
    requestOptions?: BranchesClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(
      this.__revert(agentId, branchId, request, requestOptions),
    );
  }
  private async __revert(
    agentId: string,
    branchId: string,
    request: ElevenLabs.agents.BodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost,
    requestOptions?: BranchesClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
    const resolvedConfig = this.getResolvedConfig(this.revertConfig, requestOptions);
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
      .setPath('/v1/convai/agents/{agent_id}/branches/{branch_id}/revert')
      .setRequestSchema(
        bodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPostRequest,
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addPathParam({
        key: 'branch_id',
        value: branchId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }
}
