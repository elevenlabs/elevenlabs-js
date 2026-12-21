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
  ReceptionProcedureResponse,
  receptionProcedureResponse,
} from '../../../../../../../types/ReceptionProcedureResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import {
  DeleteProceduresRequest,
  ListProceduresRequest,
  ReceptionCreateProcedureRequest,
  ReceptionUpdateProcedureRequest,
} from './requests';
import { receptionCreateProcedureRequestRequest } from '../types/ReceptionCreateProcedureRequest';
import {
  ReceptionProcedure,
  receptionProcedure,
} from '../../../../../../../types/ReceptionProcedure';
import { receptionUpdateProcedureRequestRequest } from '../types/ReceptionUpdateProcedureRequest';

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
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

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
   * List the procedures (SOPs) on the named receptionist, with the tools each one is missing.
   * @param {string} agentId - ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.
   * @param {ElevenLabs.reception.receptionists.ListProceduresRequest} request
   * @param {ProceduresClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionProcedureResponse[]>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.receptionists.procedures.list("agent_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  list(
    agentId: string,
    request: ElevenLabs.reception.receptionists.ListProceduresRequest,
    requestOptions?: ProceduresClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionProcedureResponse[]> {
    return HttpResponsePromise.fromPromise(this.__list(agentId, request, requestOptions));
  }
  private async __list(
    agentId: string,
    request: ElevenLabs.reception.receptionists.ListProceduresRequest,
    requestOptions?: ProceduresClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionProcedureResponse[]>> {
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
      .setPath('/v1/reception/customer-facing-agents/{agent_id}/procedures')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.list(receptionProcedureResponse),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionProcedureResponse[]>(_request);
  }

  /**
   * Add a procedure (SOP) to the named receptionist.
   * @param {string} agentId - ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.
   * @param {ElevenLabs.reception.receptionists.ReceptionCreateProcedureRequest} request
   * @param {ProceduresClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionProcedure>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.receptionists.procedures.create("agent_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId",
   *         name: "name",
   *         trigger: "trigger"
   *     })
   */
  create(
    agentId: string,
    request: ElevenLabs.reception.receptionists.ReceptionCreateProcedureRequest,
    requestOptions?: ProceduresClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionProcedure> {
    return HttpResponsePromise.fromPromise(this.__create(agentId, request, requestOptions));
  }
  private async __create(
    agentId: string,
    request: ElevenLabs.reception.receptionists.ReceptionCreateProcedureRequest,
    requestOptions?: ProceduresClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionProcedure>> {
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
      .setPath('/v1/reception/customer-facing-agents/{agent_id}/procedures')
      .setRequestSchema(receptionCreateProcedureRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionProcedure,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ name: request.name, trigger: request.trigger, body: request.body })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionProcedure>(_request);
  }

  /**
   * Replace an existing procedure on the named receptionist. Send every field: an omitted `body` resets to empty.
   * @param {string} agentId - ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.
   * @param {string} procedureId - ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.
   * @param {ElevenLabs.reception.receptionists.ReceptionUpdateProcedureRequest} request
   * @param {ProceduresClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionProcedure>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.receptionists.procedures.update("agent_4801jx8k3m5n7p9q2r4s6t8v0w2y", "agtprc_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId",
   *         name: "name",
   *         trigger: "trigger"
   *     })
   */
  update(
    agentId: string,
    procedureId: string,
    request: ElevenLabs.reception.receptionists.ReceptionUpdateProcedureRequest,
    requestOptions?: ProceduresClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionProcedure> {
    return HttpResponsePromise.fromPromise(
      this.__update(agentId, procedureId, request, requestOptions),
    );
  }
  private async __update(
    agentId: string,
    procedureId: string,
    request: ElevenLabs.reception.receptionists.ReceptionUpdateProcedureRequest,
    requestOptions?: ProceduresClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionProcedure>> {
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
      .setMethod('PUT')
      .setPath('/v1/reception/customer-facing-agents/{agent_id}/procedures/{procedure_id}')
      .setRequestSchema(receptionUpdateProcedureRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionProcedure,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addPathParam({
        key: 'procedure_id',
        value: procedureId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ name: request.name, trigger: request.trigger, body: request.body })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionProcedure>(_request);
  }

  /**
   * Delete a procedure from the named receptionist.
   * @param {string} agentId - ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.
   * @param {string} procedureId - ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.
   * @param {ElevenLabs.reception.receptionists.DeleteProceduresRequest} request
   * @param {ProceduresClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, string>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.receptionists.procedures.delete("agent_4801jx8k3m5n7p9q2r4s6t8v0w2y", "agtprc_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  delete(
    agentId: string,
    procedureId: string,
    request: ElevenLabs.reception.receptionists.DeleteProceduresRequest,
    requestOptions?: ProceduresClient.RequestOptions,
  ): HttpResponsePromise<Record<string, string>> {
    return HttpResponsePromise.fromPromise(
      this.__delete(agentId, procedureId, request, requestOptions),
    );
  }
  private async __delete(
    agentId: string,
    procedureId: string,
    request: ElevenLabs.reception.receptionists.DeleteProceduresRequest,
    requestOptions?: ProceduresClient.RequestOptions,
  ): Promise<WithRawResponse<Record<string, string>>> {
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
      .setPath('/v1/reception/customer-facing-agents/{agent_id}/procedures/{procedure_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), core.serialization.string()),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addPathParam({
        key: 'procedure_id',
        value: procedureId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<Record<string, string>>(_request);
  }
}
