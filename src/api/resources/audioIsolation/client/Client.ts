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
  BodyAudioIsolationV1AudioIsolationPost,
  bodyAudioIsolationV1AudioIsolationPostRequest,
} from '../types/BodyAudioIsolationV1AudioIsolationPost';
import { HttpValidationError } from '../../../types/HttpValidationError';
import {
  GetAudioIsolationHistoryResponseModel,
  getAudioIsolationHistoryResponseModel,
} from '../../../types/GetAudioIsolationHistoryResponseModel';
import { ListAudioIsolationRequest } from './requests';
import {
  BodyAudioIsolationStreamV1AudioIsolationStreamPost,
  bodyAudioIsolationStreamV1AudioIsolationStreamPostRequest,
} from '../types/BodyAudioIsolationStreamV1AudioIsolationStreamPost';

export declare namespace AudioIsolationClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for AudioIsolation operations.
 * Provides methods to interact with AudioIsolation-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AudioIsolationClient extends BaseService {
  protected convertConfig?: Partial<BaseClientOptions>;

  protected listConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected streamConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for convert.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConvertConfig(config: Partial<BaseClientOptions>): this {
    this.convertConfig = config;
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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for stream.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setStreamConfig(config: Partial<BaseClientOptions>): this {
    this.streamConfig = config;
    return this;
  }

  /**
   * Removes background noise from audio.
   * @param {ElevenLabs.BodyAudioIsolationV1AudioIsolationPost} request
   * @param {AudioIsolationClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.audioIsolation.convert({
   *         audio: fs.createReadStream("/path/to/your/file")
   *     })
   */
  convert(
    request: ElevenLabs.BodyAudioIsolationV1AudioIsolationPost,
    requestOptions?: AudioIsolationClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__convert(request, requestOptions));
  }
  private async __convert(
    request: ElevenLabs.BodyAudioIsolationV1AudioIsolationPost,
    requestOptions?: AudioIsolationClient.RequestOptions,
  ): Promise<WithRawResponse<ReadableStream<Uint8Array>>> {
    const resolvedConfig = this.getResolvedConfig(this.convertConfig, requestOptions);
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
      .setPath('/v1/audio-isolation')
      .setRequestSchema(bodyAudioIsolationV1AudioIsolationPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Binary,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }

  /**
   * Returns a list of all your audio isolation generations.
   * @param {ElevenLabs.ListAudioIsolationRequest} request
   * @param {AudioIsolationClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetAudioIsolationHistoryResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.audioIsolation.list()
   */
  list(
    request: ElevenLabs.ListAudioIsolationRequest = {},
    requestOptions?: AudioIsolationClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetAudioIsolationHistoryResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.ListAudioIsolationRequest = {},
    requestOptions?: AudioIsolationClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetAudioIsolationHistoryResponseModel>> {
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
      .setPath('/v1/audio-isolation/history')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getAudioIsolationHistoryResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'page',
        value: request.page,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetAudioIsolationHistoryResponseModel>(
      _request,
    );
  }

  /**
   * Deletes a specific audio isolation history item and the associated media files.
   * @param {string} historyItemId - Identifier of the audio isolation history item.
   * @param {AudioIsolationClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.audioIsolation.delete("historyItemId")
   */
  delete(
    historyItemId: string,
    requestOptions?: AudioIsolationClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__delete(historyItemId, requestOptions));
  }
  private async __delete(
    historyItemId: string,
    requestOptions?: AudioIsolationClient.RequestOptions,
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
      .setPath('/v1/audio-isolation/history/{history_item_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 204,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'history_item_id',
        value: historyItemId,
      })
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }

  /**
   * Removes background noise from audio.
   * @param {ElevenLabs.BodyAudioIsolationStreamV1AudioIsolationStreamPost} request
   * @param {AudioIsolationClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.audioIsolation.stream({
   *         audio: fs.createReadStream("/path/to/your/file")
   *     })
   */
  stream(
    request: ElevenLabs.BodyAudioIsolationStreamV1AudioIsolationStreamPost,
    requestOptions?: AudioIsolationClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__stream(request, requestOptions));
  }
  private async __stream(
    request: ElevenLabs.BodyAudioIsolationStreamV1AudioIsolationStreamPost,
    requestOptions?: AudioIsolationClient.RequestOptions,
  ): Promise<WithRawResponse<ReadableStream<Uint8Array>>> {
    const resolvedConfig = this.getResolvedConfig(this.streamConfig, requestOptions);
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
      .setPath('/v1/audio-isolation/stream')
      .setRequestSchema(bodyAudioIsolationStreamV1AudioIsolationStreamPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Binary,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }
}
