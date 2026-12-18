import * as core from '../../../../../../../../core';
import type * as ElevenLabs from '../../../../../../..';
import { BaseService } from '../../../../../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../../../../../http/types';
import { RequestBuilder } from '../../../../../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../../../../../http/serialization/base-serializer';
import { ElevenLabsError } from '../../../../../../../../http/errors/throwable-error';
import {
  HttpResponsePromise,
  WithRawResponse,
} from '../../../../../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../../../../../http/utils/supplier';
import { ElevenLabsEnvironment } from '../../../../../../../../http/environment';
import {
  ProcedureDraftResponseModel,
  procedureDraftResponseModel,
} from '../../../../../../../types/ProcedureDraftResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import {
  UpdateProcedureDraftRequestModel,
  updateProcedureDraftRequestModelRequest,
} from '../types/UpdateProcedureDraftRequestModel';

export declare namespace DraftsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Drafts operations.
 * Provides methods to interact with Drafts-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class DraftsClient extends BaseService {
  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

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
   * Get user's draft for a procedure
   * @param {string} agentId - Agent ID to get the procedure draft from
   * @param {string} branchId - Branch ID to get the procedure draft from
   * @param {string} procedureId - The procedure ID
   * @param {DraftsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ProcedureDraftResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.procedures.drafts.get("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtbranch_0901k4aafjxxfxt93gd841r7tv5t", "agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3")
   */
  get(
    agentId: string,
    branchId: string,
    procedureId: string,
    requestOptions?: DraftsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ProcedureDraftResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__get(agentId, branchId, procedureId, requestOptions),
    );
  }
  private async __get(
    agentId: string,
    branchId: string,
    procedureId: string,
    requestOptions?: DraftsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ProcedureDraftResponseModel>> {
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
      .setPath('/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}/draft')
      .setRequestSchema(core.serialization.unknown())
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
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ProcedureDraftResponseModel>(_request);
  }

  /**
   * Create or update user's draft for a procedure
   * @param {string} agentId - Agent ID to get the procedure draft from
   * @param {string} branchId - Branch ID to get the procedure draft from
   * @param {string} procedureId - The procedure ID
   * @param {ElevenLabs.agents.procedures.UpdateProcedureDraftRequestModel} request
   * @param {DraftsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ProcedureDraftResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.procedures.drafts.update("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtbranch_0901k4aafjxxfxt93gd841r7tv5t", "agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3", {
   *         name: "name",
   *         content: "content",
   *         type: "free_form"
   *     })
   */
  update(
    agentId: string,
    branchId: string,
    procedureId: string,
    request: ElevenLabs.agents.procedures.UpdateProcedureDraftRequestModel,
    requestOptions?: DraftsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ProcedureDraftResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__update(agentId, branchId, procedureId, request, requestOptions),
    );
  }
  private async __update(
    agentId: string,
    branchId: string,
    procedureId: string,
    request: ElevenLabs.agents.procedures.UpdateProcedureDraftRequestModel,
    requestOptions?: DraftsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ProcedureDraftResponseModel>> {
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
      .setPath('/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}/draft')
      .setRequestSchema(updateProcedureDraftRequestModelRequest)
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

  /**
   * Delete user's draft for a procedure, resetting to the committed version
   * @param {string} agentId - Agent ID to get the procedure draft from
   * @param {string} branchId - Branch ID to get the procedure draft from
   * @param {string} procedureId - The procedure ID
   * @param {DraftsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.procedures.drafts.delete("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "agtbranch_0901k4aafjxxfxt93gd841r7tv5t", "agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3")
   */
  delete(
    agentId: string,
    branchId: string,
    procedureId: string,
    requestOptions?: DraftsClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(
      this.__delete(agentId, branchId, procedureId, requestOptions),
    );
  }
  private async __delete(
    agentId: string,
    branchId: string,
    procedureId: string,
    requestOptions?: DraftsClient.RequestOptions,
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
      .setPath('/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}/draft')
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
}
