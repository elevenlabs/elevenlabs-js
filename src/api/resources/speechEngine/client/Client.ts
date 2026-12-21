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
import {
  ListSpeechEnginesResponse,
  listSpeechEnginesResponse,
} from '../../../types/ListSpeechEnginesResponse';
import { HttpValidationError } from '../../../types/HttpValidationError';
import { ListSpeechEngineRequest } from './requests';
import {
  CreateSpeechEngineRequest,
  createSpeechEngineRequestRequest,
} from '../types/CreateSpeechEngineRequest';
import { SpeechEngineResponse, speechEngineResponse } from '../../../types/SpeechEngineResponse';
import {
  UpdateSpeechEngineRequest,
  updateSpeechEngineRequestRequest,
} from '../types/UpdateSpeechEngineRequest';
import {
  DuplicateSpeechEngineRequest,
  duplicateSpeechEngineRequestRequest,
} from '../../../types/DuplicateSpeechEngineRequest';
import { SpeechEngineSocket } from './Socket';
import {
  ReconnectingWebSocket,
  mergeHeaders,
  mergeOnlyDefinedHeaders,
} from '../../../../websocket/reconnecting-websocket';
import { RUNTIME } from '../../../../http/utils/runtime';

export declare namespace SpeechEngineClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for SpeechEngine operations.
 * Provides methods to interact with SpeechEngine-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SpeechEngineClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected duplicateConfig?: Partial<BaseClientOptions>;

  protected speechEngineUpstreamConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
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
   * Sets method-level configuration for speechEngineUpstream.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSpeechEngineUpstreamConfig(config: Partial<BaseClientOptions>): this {
    this.speechEngineUpstreamConfig = config;
    return this;
  }

  /**
   * Returns a paginated list of Speech Engine resources.
   * @param {ElevenLabs.ListSpeechEngineRequest} request
   * @param {SpeechEngineClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ListSpeechEnginesResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.speechEngine.list()
   */
  list(
    request: ElevenLabs.ListSpeechEngineRequest = {},
    requestOptions?: SpeechEngineClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ListSpeechEnginesResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.ListSpeechEngineRequest = {},
    requestOptions?: SpeechEngineClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ListSpeechEnginesResponse>> {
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
      .setPath('/v1/speech-engine')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: listSpeechEnginesResponse,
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
    return this.client.callWithRawResponse<ElevenLabs.ListSpeechEnginesResponse>(_request);
  }

  /**
   * Create a new Speech Engine resource
   * @param {ElevenLabs.CreateSpeechEngineRequest} request
   * @param {SpeechEngineClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.SpeechEngineResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.speechEngine.create({
   *         speechEngine: {
   *             wsUrl: "wsUrl"
   *         }
   *     })
   */
  create(
    request: ElevenLabs.CreateSpeechEngineRequest,
    requestOptions?: SpeechEngineClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.SpeechEngineResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.CreateSpeechEngineRequest,
    requestOptions?: SpeechEngineClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.SpeechEngineResponse>> {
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
      .setPath('/v1/speech-engine')
      .setRequestSchema(createSpeechEngineRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: speechEngineResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.SpeechEngineResponse>(_request);
  }

  /**
   * Retrieve a Speech Engine resource
   * @param {string} speechEngineId - The speech engine ID (accepts seng_ or agent_ prefix)
   * @param {SpeechEngineClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.SpeechEngineResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.speechEngine.get("seng_3701k3ttaq12ewp8b7qv5rfyszkz")
   */
  get(
    speechEngineId: string,
    requestOptions?: SpeechEngineClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.SpeechEngineResponse> {
    return HttpResponsePromise.fromPromise(this.__get(speechEngineId, requestOptions));
  }
  private async __get(
    speechEngineId: string,
    requestOptions?: SpeechEngineClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.SpeechEngineResponse>> {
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
      .setPath('/v1/speech-engine/{speech_engine_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: speechEngineResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'speech_engine_id',
        value: speechEngineId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.SpeechEngineResponse>(_request);
  }

  /**
   * Update a Speech Engine resource (partial update)
   * @param {string} speechEngineId - The speech engine ID (accepts seng_ or agent_ prefix)
   * @param {ElevenLabs.UpdateSpeechEngineRequest} request
   * @param {SpeechEngineClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.SpeechEngineResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.speechEngine.update("seng_3701k3ttaq12ewp8b7qv5rfyszkz", {})
   */
  update(
    speechEngineId: string,
    request: ElevenLabs.UpdateSpeechEngineRequest = {},
    requestOptions?: SpeechEngineClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.SpeechEngineResponse> {
    return HttpResponsePromise.fromPromise(this.__update(speechEngineId, request, requestOptions));
  }
  private async __update(
    speechEngineId: string,
    request: ElevenLabs.UpdateSpeechEngineRequest = {},
    requestOptions?: SpeechEngineClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.SpeechEngineResponse>> {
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
      .setPath('/v1/speech-engine/{speech_engine_id}')
      .setRequestSchema(updateSpeechEngineRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: speechEngineResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'speech_engine_id',
        value: speechEngineId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.SpeechEngineResponse>(_request);
  }

  /**
   * Delete a Speech Engine resource
   * @param {string} speechEngineId - The speech engine ID (accepts seng_ or agent_ prefix)
   * @param {SpeechEngineClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.speechEngine.delete("seng_3701k3ttaq12ewp8b7qv5rfyszkz")
   */
  delete(
    speechEngineId: string,
    requestOptions?: SpeechEngineClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__delete(speechEngineId, requestOptions));
  }
  private async __delete(
    speechEngineId: string,
    requestOptions?: SpeechEngineClient.RequestOptions,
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
      .setPath('/v1/speech-engine/{speech_engine_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 204,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'speech_engine_id',
        value: speechEngineId,
      })
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }

  /**
   * Create a new Speech Engine resource by duplicating an existing one
   * @param {string} speechEngineId - The speech engine ID (accepts seng_ or agent_ prefix)
   * @param {ElevenLabs.DuplicateSpeechEngineRequest} request
   * @param {SpeechEngineClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.SpeechEngineResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.speechEngine.duplicate("seng_3701k3ttaq12ewp8b7qv5rfyszkz", {})
   */
  duplicate(
    speechEngineId: string,
    request?: ElevenLabs.DuplicateSpeechEngineRequest,
    requestOptions?: SpeechEngineClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.SpeechEngineResponse> {
    return HttpResponsePromise.fromPromise(
      this.__duplicate(speechEngineId, request, requestOptions),
    );
  }
  private async __duplicate(
    speechEngineId: string,
    request?: ElevenLabs.DuplicateSpeechEngineRequest,
    requestOptions?: SpeechEngineClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.SpeechEngineResponse>> {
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
        .setPath('/v1/speech-engine/{speech_engine_id}/duplicate')
        .setRequestSchema(duplicateSpeechEngineRequestRequest)
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: speechEngineResponse,
          contentType: ContentType.Json,
          status: 201,
        })
        .setDeclaredErrorStatuses([422])
        .addPathParam({
          key: 'speech_engine_id',
          value: speechEngineId,
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.SpeechEngineResponse>(_request);
  }

  public async upstream(args: SpeechEngineSocket.ConnectArgs = {}): Promise<SpeechEngineSocket> {
    const {
      protocols,
      queryParams,
      headers,
      debug,
      reconnectAttempts,
      connectionTimeoutInSeconds,
      abortSignal,
      shouldReconnect,
    } = args;
    const config = this.getResolvedConfig(this.speechEngineUpstreamConfig);
    const baseUrl =
      (await Supplier.get(config.baseUrl)) ??
      (await Supplier.get(config.environment)) ??
      ElevenLabsEnvironment.Production;
    if (!baseUrl) {
      throw new Error('Cannot connect: no baseUrl or environment configured');
    }
    const endpoint = '/speech-engine/upstream';
    const socket = new ReconnectingWebSocket({
      url: baseUrl + endpoint,
      protocols: protocols ?? [],
      queryParameters: {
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
        mergeOnlyDefinedHeaders({
          'X-ElevenLabs-Speech-Engine-Signature': args['X-ElevenLabs-Speech-Engine-Signature'],
          'X-ElevenLabs-Speech-Engine-Authorization':
            args['X-ElevenLabs-Speech-Engine-Authorization'],
        }),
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
    return new SpeechEngineSocket({
      socket,
      validateResponses: config.validation?.responseValidation ?? true,
    });
  }
}
