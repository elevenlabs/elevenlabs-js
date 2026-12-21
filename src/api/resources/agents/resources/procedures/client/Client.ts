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
  ListProceduresResponseModel,
  listProceduresResponseModel,
} from '../../../../../types/ListProceduresResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { GetProceduresRequest, ListProceduresRequest } from './requests';
import {
  CreateProcedureRequestModel,
  createProcedureRequestModelRequest,
} from '../../../../../types/CreateProcedureRequestModel';
import {
  CreateProcedureResponseModel,
  createProcedureResponseModel,
} from '../../../../../types/CreateProcedureResponseModel';
import {
  CompileProceduresResponseModel,
  compileProceduresResponseModel,
} from '../../../../../types/CompileProceduresResponseModel';
import { CompileProceduresValidationErrorResponseModel } from '../../../../../types/CompileProceduresValidationErrorResponseModel';
import {
  ProcedureAtVersionResponseModel,
  procedureAtVersionResponseModel,
} from '../../../../../types/ProcedureAtVersionResponseModel';
import {
  UpdateProcedureVisibilityRequestModel,
  updateProcedureVisibilityRequestModelRequest,
} from '../types/UpdateProcedureVisibilityRequestModel';
import {
  ProcedureDraftResponseModel,
  procedureDraftResponseModel,
} from '../../../../../types/ProcedureDraftResponseModel';
import { DraftsClient } from '../resources/drafts/client/Client';

export declare namespace ProceduresClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Procedures operations.
 * Provides methods to interact with Procedures-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ProceduresClient extends BaseService {
  protected _drafts: DraftsClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get drafts(): DraftsClient {
    return (this._drafts ??= new DraftsClient(this._options));
  }

  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected compileConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected removeConfig?: Partial<BaseClientOptions>;

  protected updateVisibilityConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for compile.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCompileConfig(config: Partial<BaseClientOptions>): this {
    this.compileConfig = config;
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
   * Sets method-level configuration for remove.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRemoveConfig(config: Partial<BaseClientOptions>): this {
    this.removeConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for updateVisibility.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateVisibilityConfig(config: Partial<BaseClientOptions>): this {
    this.updateVisibilityConfig = config;
    return this;
  }

  /**
   * List the procedures attached to this agent branch. By default, unpublished drafts take precedence over the latest committed version. Pass agent_version_id to list a published snapshot instead. has_draft is true when a procedure has unpublished draft changes on this branch. Procedure content is not included; use Get Procedure to read a procedure's body.
   * @param {string} agentId - Agent ID to get the procedure draft from
   * @param {string} branchId - Branch ID to get the procedure draft from
   * @param {ElevenLabs.agents.ListProceduresRequest} request
   * @param {ProceduresClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ListProceduresResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.procedures.list("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtbranch_0901k4aafjxxfxt93gd841r7tv5t")
   */
  list(
    agentId: string,
    branchId: string,
    request: ElevenLabs.agents.ListProceduresRequest = {},
    requestOptions?: ProceduresClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ListProceduresResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(agentId, branchId, request, requestOptions));
  }
  private async __list(
    agentId: string,
    branchId: string,
    request: ElevenLabs.agents.ListProceduresRequest = {},
    requestOptions?: ProceduresClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ListProceduresResponseModel>> {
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
      .setPath('/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: listProceduresResponseModel,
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
        key: 'agent_version_id',
        value: request.agentVersionId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ListProceduresResponseModel>(_request);
  }

  /**
   * Create a new procedure for the agent on a branch.
   * @param {string} agentId - Agent ID to get the procedure draft from
   * @param {string} branchId - Branch ID to get the procedure draft from
   * @param {ElevenLabs.CreateProcedureRequestModel} request
   * @param {ProceduresClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CreateProcedureResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.procedures.create("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtbranch_0901k4aafjxxfxt93gd841r7tv5t", {})
   */
  create(
    agentId: string,
    branchId: string,
    request?: ElevenLabs.CreateProcedureRequestModel,
    requestOptions?: ProceduresClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CreateProcedureResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__create(agentId, branchId, request, requestOptions),
    );
  }
  private async __create(
    agentId: string,
    branchId: string,
    request?: ElevenLabs.CreateProcedureRequestModel,
    requestOptions?: ProceduresClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CreateProcedureResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.createConfig, requestOptions);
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
        .setPath('/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures')
        .setRequestSchema(createProcedureRequestModelRequest)
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: createProcedureResponseModel,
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
    return this.client.callWithRawResponse<ElevenLabs.CreateProcedureResponseModel>(_request);
  }

  /**
   * Legacy. Do not use. Saving an agent draft (`POST /v1/convai/agents/{agent_id}/drafts`) and publishing an agent (`PATCH /v1/convai/agents/{agent_id}`) compile structured procedures into workflow nodes and edges, save the compiled workflow with the draft or version, and return validation errors, so a separate compile call is no longer needed. This endpoint remains available for the time being so existing callers do not break, as a dry-run that compiles the current procedure drafts into a workflow without persisting anything. It will eventually be deprecated.
   * @param {string} agentId - Agent ID to get the procedure draft from
   * @param {string} branchId - Branch ID to get the procedure draft from
   * @param {ProceduresClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CompileProceduresResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.BadRequestError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.procedures.compile("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtbranch_0901k4aafjxxfxt93gd841r7tv5t")
   */
  compile(
    agentId: string,
    branchId: string,
    requestOptions?: ProceduresClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CompileProceduresResponseModel> {
    return HttpResponsePromise.fromPromise(this.__compile(agentId, branchId, requestOptions));
  }
  private async __compile(
    agentId: string,
    branchId: string,
    requestOptions?: ProceduresClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CompileProceduresResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.compileConfig, requestOptions);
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
      .setPath('/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/compile')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: compileProceduresResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addPathParam({
        key: 'branch_id',
        value: branchId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CompileProceduresResponseModel>(_request);
  }

  /**
   * Retrieve a procedure at a specific version or the current branch HEAD.
   * @param {string} agentId - Agent ID to get the procedure draft from
   * @param {string} branchId - Branch ID to get the procedure draft from
   * @param {string} procedureId - The procedure ID
   * @param {ElevenLabs.agents.GetProceduresRequest} request
   * @param {ProceduresClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ProcedureAtVersionResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.procedures.get("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtbranch_0901k4aafjxxfxt93gd841r7tv5t", "agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3")
   */
  get(
    agentId: string,
    branchId: string,
    procedureId: string,
    request: ElevenLabs.agents.GetProceduresRequest = {},
    requestOptions?: ProceduresClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ProcedureAtVersionResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__get(agentId, branchId, procedureId, request, requestOptions),
    );
  }
  private async __get(
    agentId: string,
    branchId: string,
    procedureId: string,
    request: ElevenLabs.agents.GetProceduresRequest = {},
    requestOptions?: ProceduresClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ProcedureAtVersionResponseModel>> {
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
      .setPath('/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: procedureAtVersionResponseModel,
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
      .addPathParam({
        key: 'procedure_id',
        value: procedureId,
      })
      .addQueryParam({
        key: 'version_id',
        value: request.versionId,
      })
      .addQueryParam({
        key: 'agent_version_id',
        value: request.agentVersionId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ProcedureAtVersionResponseModel>(_request);
  }

  /**
   * Remove a procedure from the agent's draft working set. Removing a folder cascades to its entire subtree. Rejected if a procedure that stays on the branch still references a removed one.
   * @param {string} agentId - Agent ID to get the procedure draft from
   * @param {string} branchId - Branch ID to get the procedure draft from
   * @param {string} procedureId - The procedure ID
   * @param {ProceduresClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.procedures.remove("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtbranch_0901k4aafjxxfxt93gd841r7tv5t", "agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3")
   */
  remove(
    agentId: string,
    branchId: string,
    procedureId: string,
    requestOptions?: ProceduresClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(
      this.__remove(agentId, branchId, procedureId, requestOptions),
    );
  }
  private async __remove(
    agentId: string,
    branchId: string,
    procedureId: string,
    requestOptions?: ProceduresClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
    const resolvedConfig = this.getResolvedConfig(this.removeConfig, requestOptions);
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
      .setPath('/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}')
      .setRequestSchema(core.serialization.unknown())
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
      .addPathParam({
        key: 'procedure_id',
        value: procedureId,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }

  /**
   * Update or clear the visibility of a procedure draft. This is the condition that controls if a procedure is visible to the agent in its procedure menu.
   * @param {string} agentId - Agent ID to get the procedure draft from
   * @param {string} branchId - Branch ID to get the procedure draft from
   * @param {string} procedureId - The procedure ID
   * @param {ElevenLabs.agents.UpdateProcedureVisibilityRequestModel} request
   * @param {ProceduresClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ProcedureDraftResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.procedures.updateVisibility("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtbranch_0901k4aafjxxfxt93gd841r7tv5t", "agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3", {
   *         visibility: {
   *             expression: {
   *                 value: "value"
   *             }
   *         }
   *     })
   */
  updateVisibility(
    agentId: string,
    branchId: string,
    procedureId: string,
    request: ElevenLabs.agents.UpdateProcedureVisibilityRequestModel,
    requestOptions?: ProceduresClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ProcedureDraftResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__updateVisibility(agentId, branchId, procedureId, request, requestOptions),
    );
  }
  private async __updateVisibility(
    agentId: string,
    branchId: string,
    procedureId: string,
    request: ElevenLabs.agents.UpdateProcedureVisibilityRequestModel,
    requestOptions?: ProceduresClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ProcedureDraftResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.updateVisibilityConfig, requestOptions);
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
      .setPath(
        '/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}/visibility',
      )
      .setRequestSchema(updateProcedureVisibilityRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: procedureDraftResponseModel,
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
      .addPathParam({
        key: 'procedure_id',
        value: procedureId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ProcedureDraftResponseModel>(_request);
  }
}
