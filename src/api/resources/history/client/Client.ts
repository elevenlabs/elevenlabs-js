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
  GetSpeechHistoryResponse,
  getSpeechHistoryResponse,
} from '../../../types/GetSpeechHistoryResponse';
import { HttpValidationError } from '../../../types/HttpValidationError';
import { ListHistoryRequest } from './requests';
import {
  SpeechHistoryItemResponse,
  speechHistoryItemResponse,
} from '../../../types/SpeechHistoryItemResponse';
import {
  DeleteHistoryItemResponse,
  deleteHistoryItemResponse,
} from '../../../types/DeleteHistoryItemResponse';
import {
  DownloadHistoryRequest,
  downloadHistoryRequestRequest,
} from '../types/DownloadHistoryRequest';
import { DownloadBadRequestResponse } from '../types/DownloadBadRequestResponse';

export declare namespace HistoryClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for History operations.
 * Provides methods to interact with History-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class HistoryClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected getAudioConfig?: Partial<BaseClientOptions>;

  protected downloadConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for getAudio.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetAudioConfig(config: Partial<BaseClientOptions>): this {
    this.getAudioConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for download.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDownloadConfig(config: Partial<BaseClientOptions>): this {
    this.downloadConfig = config;
    return this;
  }

  /**
   * Returns a list of your generated audio (e.g. text to speech, speech to speech, Studio, dubbing). Music and SFX generations are not included and cannot currently be retrieved via the API.
   * @param {ElevenLabs.ListHistoryRequest} request
   * @param {HistoryClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetSpeechHistoryResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.history.list()
   */
  list(
    request: ElevenLabs.ListHistoryRequest = {},
    requestOptions?: HistoryClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetSpeechHistoryResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.ListHistoryRequest = {},
    requestOptions?: HistoryClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetSpeechHistoryResponse>> {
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
      .setPath('/v1/history')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getSpeechHistoryResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'start_after_history_item_id',
        value: request.startAfterHistoryItemId,
      })
      .addQueryParam({
        key: 'voice_id',
        value: request.voiceId,
      })
      .addQueryParam({
        key: 'model_id',
        value: request.modelId,
      })
      .addQueryParam({
        key: 'date_before_unix',
        value: request.dateBeforeUnix,
      })
      .addQueryParam({
        key: 'date_after_unix',
        value: request.dateAfterUnix,
      })
      .addQueryParam({
        key: 'sort_direction',
        value: request.sortDirection,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'source',
        value: request.source,
      })
      .addQueryParam({
        key: 'sources',
        value: request.sources,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetSpeechHistoryResponse>(_request);
  }

  /**
   * Retrieves a history item.
   * @param {string} historyItemId - ID of the history item to be used. You can use the [Get generated items](/docs/api-reference/history/list) endpoint to retrieve a list of history items.
   * @param {HistoryClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.SpeechHistoryItemResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.history.get("VW7YKqPnjY4h39yTbx2L")
   */
  get(
    historyItemId: string,
    requestOptions?: HistoryClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.SpeechHistoryItemResponse> {
    return HttpResponsePromise.fromPromise(this.__get(historyItemId, requestOptions));
  }
  private async __get(
    historyItemId: string,
    requestOptions?: HistoryClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.SpeechHistoryItemResponse>> {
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
      .setPath('/v1/history/{history_item_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: speechHistoryItemResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'history_item_id',
        value: historyItemId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.SpeechHistoryItemResponse>(_request);
  }

  /**
   * Delete a history item by its ID
   * @param {string} historyItemId - ID of the history item to be used. You can use the [Get generated items](/docs/api-reference/history/list) endpoint to retrieve a list of history items.
   * @param {HistoryClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DeleteHistoryItemResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.history.delete("VW7YKqPnjY4h39yTbx2L")
   */
  delete(
    historyItemId: string,
    requestOptions?: HistoryClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DeleteHistoryItemResponse> {
    return HttpResponsePromise.fromPromise(this.__delete(historyItemId, requestOptions));
  }
  private async __delete(
    historyItemId: string,
    requestOptions?: HistoryClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DeleteHistoryItemResponse>> {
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
      .setPath('/v1/history/{history_item_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: deleteHistoryItemResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'history_item_id',
        value: historyItemId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DeleteHistoryItemResponse>(_request);
  }

  /**
   * Returns the audio of an history item.
   * @param {string} historyItemId - ID of the history item to be used. You can use the [Get generated items](/docs/api-reference/history/list) endpoint to retrieve a list of history items.
   * @param {HistoryClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - The audio file of the history item.
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.history.getAudio("VW7YKqPnjY4h39yTbx2L")
   */
  getAudio(
    historyItemId: string,
    requestOptions?: HistoryClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__getAudio(historyItemId, requestOptions));
  }
  private async __getAudio(
    historyItemId: string,
    requestOptions?: HistoryClient.RequestOptions,
  ): Promise<WithRawResponse<ReadableStream<Uint8Array>>> {
    const resolvedConfig = this.getResolvedConfig(this.getAudioConfig, requestOptions);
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
      .setPath('/v1/history/{history_item_id}/audio')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Binary,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'history_item_id',
        value: historyItemId,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }

  /**
   * Download one or more history items. If one history item ID is provided, we will return a single audio file. If more than one history item IDs are provided, we will provide the history items packed into a .zip file.
   * @param {ElevenLabs.DownloadHistoryRequest} request
   * @param {HistoryClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - The requested audio file, or a zip file containing multiple audio files when multiple history items are requested.
   *
   * @throws {@link ElevenLabs.BadRequestError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.history.download({
   *         historyItemIds: ["historyItemIds"]
   *     })
   */
  download(
    request: ElevenLabs.DownloadHistoryRequest,
    requestOptions?: HistoryClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__download(request, requestOptions));
  }
  private async __download(
    request: ElevenLabs.DownloadHistoryRequest,
    requestOptions?: HistoryClient.RequestOptions,
  ): Promise<WithRawResponse<ReadableStream<Uint8Array>>> {
    const resolvedConfig = this.getResolvedConfig(this.downloadConfig, requestOptions);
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
      .setPath('/v1/history/download')
      .setRequestSchema(downloadHistoryRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Binary,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }
}
