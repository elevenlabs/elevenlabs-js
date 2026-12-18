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
  MediaGenerationListResponse,
  mediaGenerationListResponse,
} from '../../../../../types/MediaGenerationListResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListTextToSpeechRequest } from './requests';
import {
  TextToSpeechGenerationRequest,
  textToSpeechGenerationRequestRequest,
} from '../../../../../types/TextToSpeechGenerationRequest';
import {
  MediaGenerationCreateResponse,
  mediaGenerationCreateResponse,
} from '../../../../../types/MediaGenerationCreateResponse';
import {
  MediaGenerationResponse,
  mediaGenerationResponse,
} from '../../../../../types/MediaGenerationResponse';

export declare namespace TextToSpeechClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for TextToSpeech operations.
 * Provides methods to interact with TextToSpeech-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TextToSpeechClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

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
   * List the speech generations created through this API, newest first.
   * @param {ElevenLabs.flows.ListTextToSpeechRequest} request
   * @param {TextToSpeechClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.MediaGenerationListResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.flows.textToSpeech.list()
   */
  list(
    request: ElevenLabs.flows.ListTextToSpeechRequest = {},
    requestOptions?: TextToSpeechClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.MediaGenerationListResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.flows.ListTextToSpeechRequest = {},
    requestOptions?: TextToSpeechClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.MediaGenerationListResponse>> {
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
      .setPath('/v1/flows/text-to-speech')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: mediaGenerationListResponse,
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
        key: 'status',
        value: request.status,
      })
      .addQueryParam({
        key: 'model_id',
        value: request.modelId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.MediaGenerationListResponse>(_request);
  }

  /**
   * Start a speech generation with the selected model. Charged per character via text-to-speech billing. Use this over `/v1/text-to-speech` for the asynchronous generation lifecycle or for models not offered there; for direct, synchronous speech synthesis, prefer `/v1/text-to-speech`.
   * @param {ElevenLabs.TextToSpeechGenerationRequest} request
   * @param {TextToSpeechClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.MediaGenerationCreateResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.flows.textToSpeech.create({
   *         text: "The first move is what sets everything in motion.",
   *         voice: "JBFqnCBsd6RMkjVDRZzb",
   *         modelId: "eleven_flash_v2_5"
   *     })
   */
  create(
    request: ElevenLabs.TextToSpeechGenerationRequest,
    requestOptions?: TextToSpeechClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.MediaGenerationCreateResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.TextToSpeechGenerationRequest,
    requestOptions?: TextToSpeechClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.MediaGenerationCreateResponse>> {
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
      .setPath('/v1/flows/text-to-speech')
      .setRequestSchema(textToSpeechGenerationRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: mediaGenerationCreateResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.MediaGenerationCreateResponse>(_request);
  }

  /**
   * Retrieve the status of a speech generation, and retrieve its output URL once completed.
   * @param {string} generationId -
   * @param {TextToSpeechClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.MediaGenerationResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.flows.textToSpeech.get("generationId")
   */
  get(
    generationId: string,
    requestOptions?: TextToSpeechClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.MediaGenerationResponse> {
    return HttpResponsePromise.fromPromise(this.__get(generationId, requestOptions));
  }
  private async __get(
    generationId: string,
    requestOptions?: TextToSpeechClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.MediaGenerationResponse>> {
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
      .setPath('/v1/flows/text-to-speech/{generation_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: mediaGenerationResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'generation_id',
        value: generationId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.MediaGenerationResponse>(_request);
  }
}
