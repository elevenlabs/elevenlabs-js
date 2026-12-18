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
import { SseStream as Stream } from '../../../../http/utils/sse-stream';
import { HttpResponsePromise, WithRawResponse } from '../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { ElevenLabsEnvironment } from '../../../../http/environment';
import { bodyTextToDialogueMultiVoiceV1TextToDialoguePostRequest } from '../types/BodyTextToDialogueMultiVoiceV1TextToDialoguePost';
import { HttpValidationError } from '../../../types/HttpValidationError';
import {
  BodyTextToDialogueFullWithTimestamps,
  BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost,
  BodyTextToDialogueMultiVoiceV1TextToDialoguePost,
  BodyTextToDialogueStreamWithTimestamps,
} from './requests';
import { bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest } from '../types/BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost';
import { bodyTextToDialogueStreamWithTimestampsRequest } from '../types/BodyTextToDialogueStreamWithTimestamps';
import {
  StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel,
  streamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel,
} from '../../../types/StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel';
import { bodyTextToDialogueFullWithTimestampsRequest } from '../types/BodyTextToDialogueFullWithTimestamps';
import {
  AudioWithTimestampsAndVoiceSegmentsResponseModel,
  audioWithTimestampsAndVoiceSegmentsResponseModel,
} from '../../../types/AudioWithTimestampsAndVoiceSegmentsResponseModel';
import { TextToDialogueRealtimeApplyTextNormalization } from '../../v1TextToDialogueStreamInput/types/TextToDialogueRealtimeApplyTextNormalization';
import { TextToDialogueSocket } from './Socket';
import { ReconnectingWebSocket, mergeHeaders } from '../../../../websocket/reconnecting-websocket';
import { RUNTIME } from '../../../../http/utils/runtime';

export declare namespace TextToDialogueClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for TextToDialogue operations.
 * Provides methods to interact with TextToDialogue-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TextToDialogueClient extends BaseService {
  protected convertConfig?: Partial<BaseClientOptions>;

  protected streamConfig?: Partial<BaseClientOptions>;

  protected streamWithTimestampsConfig?: Partial<BaseClientOptions>;

  protected convertWithTimestampsConfig?: Partial<BaseClientOptions>;

  protected v1TextToDialogueStreamInputConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for stream.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setStreamConfig(config: Partial<BaseClientOptions>): this {
    this.streamConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for streamWithTimestamps.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setStreamWithTimestampsConfig(config: Partial<BaseClientOptions>): this {
    this.streamWithTimestampsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for convertWithTimestamps.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConvertWithTimestampsConfig(config: Partial<BaseClientOptions>): this {
    this.convertWithTimestampsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for v1TextToDialogueStreamInput.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setV1TextToDialogueStreamInputConfig(config: Partial<BaseClientOptions>): this {
    this.v1TextToDialogueStreamInputConfig = config;
    return this;
  }

  /**
   * Converts a list of text and voice ID pairs into speech (dialogue) and returns audio.
   * @param {ElevenLabs.BodyTextToDialogueMultiVoiceV1TextToDialoguePost} request
   * @param {TextToDialogueClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - The generated audio file
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.textToDialogue.convert({
   *         inputs: [{
   *             text: "text",
   *             voiceId: "voiceId"
   *         }]
   *     })
   */
  convert(
    request: ElevenLabs.BodyTextToDialogueMultiVoiceV1TextToDialoguePost,
    requestOptions?: TextToDialogueClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__convert(request, requestOptions));
  }
  private async __convert(
    request: ElevenLabs.BodyTextToDialogueMultiVoiceV1TextToDialoguePost,
    requestOptions?: TextToDialogueClient.RequestOptions,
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
      .setPath('/v1/text-to-dialogue')
      .setRequestSchema(bodyTextToDialogueMultiVoiceV1TextToDialoguePostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Binary,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'output_format',
        value: request.outputFormat,
      })
      .addQueryParam({
        key: 'enable_logging',
        value: request.enableLogging,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        inputs: request.inputs,
        modelId: request.modelId,
        languageCode: request.languageCode,
        settings: request.settings,
        previousText: request.previousText,
        futureText: request.futureText,
        pronunciationDictionaryLocators: request.pronunciationDictionaryLocators,
        seed: request.seed,
        applyTextNormalization: request.applyTextNormalization,
        usePvcAsIvc: request.usePvcAsIvc,
        previousRequestIds: request.previousRequestIds,
        nextRequestIds: request.nextRequestIds,
        audioEffects: request.audioEffects,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }

  /**
   * Converts a list of text and voice ID pairs into speech (dialogue) and returns an audio stream.
   * @param {ElevenLabs.BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost} request
   * @param {TextToDialogueClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - Streaming audio data
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.textToDialogue.stream({
   *         inputs: [{
   *             text: "text",
   *             voiceId: "voiceId"
   *         }]
   *     })
   */
  stream(
    request: ElevenLabs.BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost,
    requestOptions?: TextToDialogueClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__stream(request, requestOptions));
  }
  private async __stream(
    request: ElevenLabs.BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost,
    requestOptions?: TextToDialogueClient.RequestOptions,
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
      .setPath('/v1/text-to-dialogue/stream')
      .setRequestSchema(bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Binary,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'output_format',
        value: request.outputFormat,
      })
      .addQueryParam({
        key: 'enable_logging',
        value: request.enableLogging,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        inputs: request.inputs,
        modelId: request.modelId,
        languageCode: request.languageCode,
        settings: request.settings,
        previousText: request.previousText,
        futureText: request.futureText,
        pronunciationDictionaryLocators: request.pronunciationDictionaryLocators,
        seed: request.seed,
        applyTextNormalization: request.applyTextNormalization,
        usePvcAsIvc: request.usePvcAsIvc,
        previousRequestIds: request.previousRequestIds,
        nextRequestIds: request.nextRequestIds,
        audioEffects: request.audioEffects,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }

  /**
   * Converts a list of text and voice ID pairs into speech (dialogue) and returns a stream of JSON blobs containing audio as a base64 encoded string and timestamps
   * @param {BodyTextToDialogueStreamWithTimestamps} request
   * @param {TextToDialogueClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Stream<StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel>>} - Stream of transcription chunks
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.textToDialogue.streamWithTimestamps({
   *         inputs: [{
   *             text: "text",
   *             voiceId: "voiceId"
   *         }]
   *     })
   */
  public streamWithTimestamps(
    request: BodyTextToDialogueStreamWithTimestamps,
    requestOptions?: TextToDialogueClient.RequestOptions,
  ): HttpResponsePromise<Stream<StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel>> {
    return HttpResponsePromise.fromPromise(this.__streamWithTimestamps(request, requestOptions));
  }
  private async __streamWithTimestamps(
    request: BodyTextToDialogueStreamWithTimestamps,
    requestOptions?: TextToDialogueClient.RequestOptions,
  ): Promise<
    WithRawResponse<Stream<StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel>>
  > {
    const resolvedConfig = this.getResolvedConfig(this.streamWithTimestampsConfig, requestOptions);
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
      .setPath('/v1/text-to-dialogue/stream/with-timestamps')
      .setRequestSchema(bodyTextToDialogueStreamWithTimestampsRequest)
      .setEventShape({ type: 'json', messageTerminator: '\n' })
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: streamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'output_format',
        value: request.outputFormat,
      })
      .addQueryParam({
        key: 'enable_logging',
        value: request.enableLogging,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        inputs: request.inputs,
        modelId: request.modelId,
        languageCode: request.languageCode,
        settings: request.settings,
        pronunciationDictionaryLocators: request.pronunciationDictionaryLocators,
        seed: request.seed,
        applyTextNormalization: request.applyTextNormalization,
        usePvcAsIvc: request.usePvcAsIvc,
        previousRequestIds: request.previousRequestIds,
        nextRequestIds: request.nextRequestIds,
        previousText: request.previousText,
        futureText: request.futureText,
        audioEffects: request.audioEffects,
      })
      .build();
    return this.client.openStream<StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel>(
      _request,
    );
  }

  /**
   * Generate dialogue from text with precise character-level timing information for audio-text synchronization.
   * @param {ElevenLabs.BodyTextToDialogueFullWithTimestamps} request
   * @param {TextToDialogueClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AudioWithTimestampsAndVoiceSegmentsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.textToDialogue.convertWithTimestamps({
   *         inputs: [{
   *             text: "text",
   *             voiceId: "voiceId"
   *         }]
   *     })
   */
  convertWithTimestamps(
    request: ElevenLabs.BodyTextToDialogueFullWithTimestamps,
    requestOptions?: TextToDialogueClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AudioWithTimestampsAndVoiceSegmentsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__convertWithTimestamps(request, requestOptions));
  }
  private async __convertWithTimestamps(
    request: ElevenLabs.BodyTextToDialogueFullWithTimestamps,
    requestOptions?: TextToDialogueClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AudioWithTimestampsAndVoiceSegmentsResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.convertWithTimestampsConfig, requestOptions);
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
      .setPath('/v1/text-to-dialogue/with-timestamps')
      .setRequestSchema(bodyTextToDialogueFullWithTimestampsRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: audioWithTimestampsAndVoiceSegmentsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'output_format',
        value: request.outputFormat,
      })
      .addQueryParam({
        key: 'enable_logging',
        value: request.enableLogging,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        inputs: request.inputs,
        modelId: request.modelId,
        languageCode: request.languageCode,
        settings: request.settings,
        pronunciationDictionaryLocators: request.pronunciationDictionaryLocators,
        seed: request.seed,
        applyTextNormalization: request.applyTextNormalization,
        usePvcAsIvc: request.usePvcAsIvc,
        previousRequestIds: request.previousRequestIds,
        nextRequestIds: request.nextRequestIds,
        previousText: request.previousText,
        futureText: request.futureText,
        audioEffects: request.audioEffects,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AudioWithTimestampsAndVoiceSegmentsResponseModel>(
      _request,
    );
  }

  public async realtime(
    args: TextToDialogueSocket.ConnectArgs = {},
  ): Promise<TextToDialogueSocket> {
    const {
      modelId,
      outputFormat,
      languageCode,
      syncAlignment,
      applyTextNormalization,
      seed,
      enableLogging,
      protocols,
      queryParams,
      headers,
      debug,
      reconnectAttempts,
      connectionTimeoutInSeconds,
      abortSignal,
      shouldReconnect,
    } = args;
    const config = this.getResolvedConfig(this.v1TextToDialogueStreamInputConfig);
    const baseUrl =
      (await Supplier.get(config.baseUrl)) ??
      (await Supplier.get(config.environment)) ??
      ElevenLabsEnvironment.Production;
    if (!baseUrl) {
      throw new Error('Cannot connect: no baseUrl or environment configured');
    }
    const endpoint = '/v1/text-to-dialogue/stream-input';
    const socket = new ReconnectingWebSocket({
      url: baseUrl + endpoint,
      protocols: protocols ?? [],
      queryParameters: {
        model_id: modelId,
        output_format: outputFormat,
        language_code: languageCode,
        sync_alignment: syncAlignment,
        apply_text_normalization: applyTextNormalization,
        seed: seed,
        enable_logging: enableLogging,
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
    return new TextToDialogueSocket({
      socket,
      validateResponses: config.validation?.responseValidation ?? true,
    });
  }
}
