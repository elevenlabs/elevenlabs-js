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
  EraseUserMemoryRequestModel,
  eraseUserMemoryRequestModelRequest,
} from '../types/EraseUserMemoryRequestModel';
import {
  EraseUserMemoryResponseModel,
  eraseUserMemoryResponseModel,
} from '../../../../../types/EraseUserMemoryResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  ExportUserMemoryRequestModel,
  exportUserMemoryRequestModelRequest,
} from '../types/ExportUserMemoryRequestModel';
import {
  ExportUserMemoryResponseModel,
  exportUserMemoryResponseModel,
} from '../../../../../types/ExportUserMemoryResponseModel';
import { FactsClient } from '../resources/facts/client/Client';
import { EntitiesClient } from '../resources/entities/client/Client';

export declare namespace UserMemoryClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for UserMemory operations.
 * Provides methods to interact with UserMemory-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class UserMemoryClient extends BaseService {
  protected _facts: FactsClient | undefined;
  protected _entities: EntitiesClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get facts(): FactsClient {
    return (this._facts ??= new FactsClient(this._options));
  }

  public get entities(): EntitiesClient {
    return (this._entities ??= new EntitiesClient(this._options));
  }

  protected eraseConfig?: Partial<BaseClientOptions>;

  protected exportConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for erase.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setEraseConfig(config: Partial<BaseClientOptions>): this {
    this.eraseConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for export.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setExportConfig(config: Partial<BaseClientOptions>): this {
    this.exportConfig = config;
    return this;
  }

  /**
   * Erase what this agent remembers about an end user: it stops drawing on their earlier conversations, and what it learned from them is deleted. With `opt_out`, it also stops remembering them in future ones. Other agents' memories of the user are kept. The conversations themselves are not deleted; use the Delete Conversation endpoint for that.
   * @param {string} agentId - The id of an agent.
   * @param {ElevenLabs.agents.EraseUserMemoryRequestModel} request
   * @param {UserMemoryClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.EraseUserMemoryResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.userMemory.erase("agent_3701k3ttaq12ewp8b7qv5rfyszkz", {
   *         userId: "userId"
   *     })
   */
  erase(
    agentId: string,
    request: ElevenLabs.agents.EraseUserMemoryRequestModel,
    requestOptions?: UserMemoryClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.EraseUserMemoryResponseModel> {
    return HttpResponsePromise.fromPromise(this.__erase(agentId, request, requestOptions));
  }
  private async __erase(
    agentId: string,
    request: ElevenLabs.agents.EraseUserMemoryRequestModel,
    requestOptions?: UserMemoryClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.EraseUserMemoryResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.eraseConfig, requestOptions);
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
      .setPath('/v1/convai/agents/{agent_id}/user-memory/erase')
      .setRequestSchema(eraseUserMemoryRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: eraseUserMemoryResponseModel,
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
    return this.client.callWithRawResponse<ElevenLabs.EraseUserMemoryResponseModel>(_request);
  }

  /**
   * Get a copy of everything this agent remembers about an end user, to answer their request to access or take their data; each agent remembers its users separately. Conversations are not included; use the Get Conversation Details endpoint for those. Someone who reached you under identities that were never linked is a separate user for each.
   * @param {string} agentId - The id of an agent.
   * @param {ElevenLabs.agents.ExportUserMemoryRequestModel} request
   * @param {UserMemoryClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ExportUserMemoryResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.userMemory.export("agent_3701k3ttaq12ewp8b7qv5rfyszkz", {
   *         userId: "userId"
   *     })
   */
  export(
    agentId: string,
    request: ElevenLabs.agents.ExportUserMemoryRequestModel,
    requestOptions?: UserMemoryClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ExportUserMemoryResponseModel> {
    return HttpResponsePromise.fromPromise(this.__export(agentId, request, requestOptions));
  }
  private async __export(
    agentId: string,
    request: ElevenLabs.agents.ExportUserMemoryRequestModel,
    requestOptions?: UserMemoryClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ExportUserMemoryResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.exportConfig, requestOptions);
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
      .setPath('/v1/convai/agents/{agent_id}/user-memory/export')
      .setRequestSchema(exportUserMemoryRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: exportUserMemoryResponseModel,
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
    return this.client.callWithRawResponse<ElevenLabs.ExportUserMemoryResponseModel>(_request);
  }
}
