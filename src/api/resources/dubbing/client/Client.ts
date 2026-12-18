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
  DubbingMetadataPageResponseModel,
  dubbingMetadataPageResponseModel,
} from '../../../types/DubbingMetadataPageResponseModel';
import { HttpValidationError } from '../../../types/HttpValidationError';
import { ListDubbingRequest } from './requests';
import {
  BodyDubAVideoOrAnAudioFileV1DubbingPost,
  bodyDubAVideoOrAnAudioFileV1DubbingPostRequest,
} from '../types/BodyDubAVideoOrAnAudioFileV1DubbingPost';
import { DoDubbingResponse, doDubbingResponse } from '../../../types/DoDubbingResponse';
import {
  DubbingMetadataResponse,
  dubbingMetadataResponse,
} from '../../../types/DubbingMetadataResponse';
import {
  DeleteDubbingResponseModel,
  deleteDubbingResponseModel,
} from '../../../types/DeleteDubbingResponseModel';
import { DubbingLiveMaxLagS } from '../../v1DubbingLive/types/DubbingLiveMaxLagS';
import { DubbingLiveInputFormat } from '../../v1DubbingLive/types/DubbingLiveInputFormat';
import { DubbingLiveInputNumChannels } from '../../v1DubbingLive/types/DubbingLiveInputNumChannels';
import { DubbingLiveOutputFormat } from '../../v1DubbingLive/types/DubbingLiveOutputFormat';
import { DubbingSocket } from './Socket';
import { ReconnectingWebSocket, mergeHeaders } from '../../../../websocket/reconnecting-websocket';
import { RUNTIME } from '../../../../http/utils/runtime';
import { AudioClient } from '../resources/audio/client/Client';
import { ProjectClient } from '../resources/project/client/Client';
import { TranscriptsClient } from '../resources/transcripts/client/Client';

export declare namespace DubbingClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Dubbing operations.
 * Provides methods to interact with Dubbing-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class DubbingClient extends BaseService {
  protected _audio: AudioClient | undefined;
  protected _project: ProjectClient | undefined;
  protected _transcripts: TranscriptsClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get audio(): AudioClient {
    return (this._audio ??= new AudioClient(this._options));
  }

  public get project(): ProjectClient {
    return (this._project ??= new ProjectClient(this._options));
  }

  public get transcripts(): TranscriptsClient {
    return (this._transcripts ??= new TranscriptsClient(this._options));
  }

  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected v1DubbingLiveConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for v1DubbingLive.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setV1DubbingLiveConfig(config: Partial<BaseClientOptions>): this {
    this.v1DubbingLiveConfig = config;
    return this;
  }

  /**
   * List the dubs you have access to.
   * @param {ElevenLabs.ListDubbingRequest} request
   * @param {DubbingClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DubbingMetadataPageResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.list()
   */
  list(
    request: ElevenLabs.ListDubbingRequest = {},
    requestOptions?: DubbingClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingMetadataPageResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.ListDubbingRequest = {},
    requestOptions?: DubbingClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingMetadataPageResponseModel>> {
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
      .setPath('/v1/dubbing')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: dubbingMetadataPageResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'dubbing_status',
        value: request.dubbingStatus,
      })
      .addQueryParam({
        key: 'dubbing_statuses',
        value: request.dubbingStatuses,
      })
      .addQueryParam({
        key: 'dubbing_models',
        value: request.dubbingModels,
      })
      .addQueryParam({
        key: 'target_language_codes',
        value: request.targetLanguageCodes,
      })
      .addQueryParam({
        key: 'creation_sources',
        value: request.creationSources,
      })
      .addQueryParam({
        key: 'filter_by_creator',
        value: request.filterByCreator,
      })
      .addQueryParam({
        key: 'order_by',
        value: request.orderBy,
      })
      .addQueryParam({
        key: 'order_direction',
        value: request.orderDirection,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DubbingMetadataPageResponseModel>(_request);
  }

  /**
   * Dubs a provided audio or video file into given language.
   * @param {ElevenLabs.BodyDubAVideoOrAnAudioFileV1DubbingPost} request
   * @param {DubbingClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DoDubbingResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.create({
   *         targetLang: "targetLang"
   *     })
   */
  create(
    request?: ElevenLabs.BodyDubAVideoOrAnAudioFileV1DubbingPost,
    requestOptions?: DubbingClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DoDubbingResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request?: ElevenLabs.BodyDubAVideoOrAnAudioFileV1DubbingPost,
    requestOptions?: DubbingClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DoDubbingResponse>> {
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
        .setPath('/v1/dubbing')
        .setRequestSchema(bodyDubAVideoOrAnAudioFileV1DubbingPostRequest)
        .setRequestContentType(ContentType.MultipartFormData)
        .addResponse({
          schema: doDubbingResponse,
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([422]);
      if (request !== undefined) {
        _requestBuilder = _requestBuilder.addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.DoDubbingResponse>(_request);
  }

  /**
   * Returns metadata about a dubbing project, including whether it's still in progress or not
   * @param {string} dubbingId - ID of the dubbing project.
   * @param {DubbingClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DubbingMetadataResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.get("dubbingId")
   */
  get(
    dubbingId: string,
    requestOptions?: DubbingClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingMetadataResponse> {
    return HttpResponsePromise.fromPromise(this.__get(dubbingId, requestOptions));
  }
  private async __get(
    dubbingId: string,
    requestOptions?: DubbingClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingMetadataResponse>> {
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
      .setPath('/v1/dubbing/{dubbing_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: dubbingMetadataResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'dubbing_id',
        value: dubbingId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DubbingMetadataResponse>(_request);
  }

  /**
   * Deletes a dubbing project.
   * @param {string} dubbingId - ID of the dubbing project.
   * @param {DubbingClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DeleteDubbingResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.delete("dubbingId")
   */
  delete(
    dubbingId: string,
    requestOptions?: DubbingClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DeleteDubbingResponseModel> {
    return HttpResponsePromise.fromPromise(this.__delete(dubbingId, requestOptions));
  }
  private async __delete(
    dubbingId: string,
    requestOptions?: DubbingClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DeleteDubbingResponseModel>> {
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
      .setPath('/v1/dubbing/{dubbing_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: deleteDubbingResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'dubbing_id',
        value: dubbingId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DeleteDubbingResponseModel>(_request);
  }

  public async live(args: DubbingSocket.ConnectArgs): Promise<DubbingSocket> {
    const {
      authorization,
      targetLanguage,
      sourceLanguage,
      maxLagS,
      cloningStrength,
      inputFormat,
      inputNumChannels,
      outputFormat,
      clientSessionId,
      protocols,
      queryParams,
      headers,
      debug,
      reconnectAttempts,
      connectionTimeoutInSeconds,
      abortSignal,
      shouldReconnect,
    } = args;
    const config = this.getResolvedConfig(this.v1DubbingLiveConfig);
    const baseUrl =
      (await Supplier.get(config.baseUrl)) ??
      (await Supplier.get(config.environment)) ??
      ElevenLabsEnvironment.Production;
    if (!baseUrl) {
      throw new Error('Cannot connect: no baseUrl or environment configured');
    }
    const endpoint = '/v1/dubbing/live';
    const socket = new ReconnectingWebSocket({
      url: baseUrl + endpoint,
      protocols: protocols ?? [],
      queryParameters: {
        authorization: authorization,
        target_language: targetLanguage,
        source_language: sourceLanguage,
        max_lag_s: maxLagS,
        cloning_strength: cloningStrength,
        input_format: inputFormat,
        input_num_channels: inputNumChannels,
        output_format: outputFormat,
        client_session_id: clientSessionId,
        ...queryParams,
      },
      headers: mergeHeaders(
        {
          'X-Fern-Language': 'JavaScript',
          'X-Fern-SDK-Name': '@elevenlabs/elevenlabs-js',
          'X-Fern-SDK-Version': '3.0.907',
          'User-Agent': '@elevenlabs/elevenlabs-js/3.0.907',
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
    return new DubbingSocket({
      socket,
      validateResponses: config.validation?.responseValidation ?? true,
    });
  }
}
