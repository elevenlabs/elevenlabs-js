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
import { bodyTextToSpeechFullRequest } from '../types/BodyTextToSpeechFull';
import { HttpValidationError } from '../../../types/HttpValidationError';
import {
  BodyTextToSpeechFull,
  BodyTextToSpeechFullWithTimestamps,
  StreamTextToSpeechRequest,
  StreamTextToSpeechWithTimestampsRequest,
} from './requests';
import { bodyTextToSpeechFullWithTimestampsRequest } from '../types/BodyTextToSpeechFullWithTimestamps';
import {
  AudioWithTimestampsResponse,
  audioWithTimestampsResponse,
} from '../../../types/AudioWithTimestampsResponse';
import {
  BodyTextToSpeechStream,
  bodyTextToSpeechStreamRequest,
} from '../types/BodyTextToSpeechStream';
import {
  BodyTextToSpeechStreamWithTimestamps,
  bodyTextToSpeechStreamWithTimestampsRequest,
} from '../types/BodyTextToSpeechStreamWithTimestamps';
import {
  StreamingAudioChunkWithTimestampsResponse,
  streamingAudioChunkWithTimestampsResponse,
} from '../../../types/StreamingAudioChunkWithTimestampsResponse';
import { TextToSpeechRealtimeApplyTextNormalization } from '../../v1TextToSpeechVoiceIdStreamInput/types/TextToSpeechRealtimeApplyTextNormalization';
import { TextToSpeechSocket } from './Socket';
import { ReconnectingWebSocket, mergeHeaders } from '../../../../websocket/reconnecting-websocket';
import { RUNTIME } from '../../../../http/utils/runtime';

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
  protected convertConfig?: Partial<BaseClientOptions>;

  protected convertWithTimestampsConfig?: Partial<BaseClientOptions>;

  protected streamConfig?: Partial<BaseClientOptions>;

  protected streamWithTimestampsConfig?: Partial<BaseClientOptions>;

  protected v1TextToSpeechVoiceIdStreamInputConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for convertWithTimestamps.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConvertWithTimestampsConfig(config: Partial<BaseClientOptions>): this {
    this.convertWithTimestampsConfig = config;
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
   * Sets method-level configuration for v1TextToSpeechVoiceIdStreamInput.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setV1TextToSpeechVoiceIdStreamInputConfig(config: Partial<BaseClientOptions>): this {
    this.v1TextToSpeechVoiceIdStreamInputConfig = config;
    return this;
  }

  /**
   * Converts text into speech using a voice of your choice and returns audio.
   * @param {string} voiceId - ID of the voice to be used. Use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.
   * @param {ElevenLabs.BodyTextToSpeechFull} request
   * @param {TextToSpeechClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - The generated audio file
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.textToSpeech.convert("21m00Tcm4TlvDq8ikWAM", {
   *         text: "This is a test for the API of ElevenLabs."
   *     })
   */
  convert(
    voiceId: string,
    request: ElevenLabs.BodyTextToSpeechFull,
    requestOptions?: TextToSpeechClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__convert(voiceId, request, requestOptions));
  }
  private async __convert(
    voiceId: string,
    request: ElevenLabs.BodyTextToSpeechFull,
    requestOptions?: TextToSpeechClient.RequestOptions,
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
      .setPath('/v1/text-to-speech/{voice_id}')
      .setRequestSchema(bodyTextToSpeechFullRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Binary,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'voice_id',
        value: voiceId,
      })
      .addQueryParam({
        key: 'enable_logging',
        value: request.enableLogging,
      })
      .addQueryParam({
        key: 'optimize_streaming_latency',
        value: request.optimizeStreamingLatency,
      })
      .addQueryParam({
        key: 'output_format',
        value: request.outputFormat,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        text: request.text,
        modelId: request.modelId,
        languageCode: request.languageCode,
        voiceSettings: request.voiceSettings,
        pronunciationDictionaryLocators: request.pronunciationDictionaryLocators,
        seed: request.seed,
        previousText: request.previousText,
        nextText: request.nextText,
        previousRequestIds: request.previousRequestIds,
        nextRequestIds: request.nextRequestIds,
        usePvcAsIvc: request.usePvcAsIvc,
        applyTextNormalization: request.applyTextNormalization,
        applyLanguageTextNormalization: request.applyLanguageTextNormalization,
        audioEffects: request.audioEffects,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }

  /**
   * Generate speech from text with precise character-level timing information for audio-text synchronization.
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {ElevenLabs.BodyTextToSpeechFullWithTimestamps} request
   * @param {TextToSpeechClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AudioWithTimestampsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.textToSpeech.convertWithTimestamps("21m00Tcm4TlvDq8ikWAM", {
   *         text: "This is a test for the API of ElevenLabs."
   *     })
   */
  convertWithTimestamps(
    voiceId: string,
    request: ElevenLabs.BodyTextToSpeechFullWithTimestamps,
    requestOptions?: TextToSpeechClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AudioWithTimestampsResponse> {
    return HttpResponsePromise.fromPromise(
      this.__convertWithTimestamps(voiceId, request, requestOptions),
    );
  }
  private async __convertWithTimestamps(
    voiceId: string,
    request: ElevenLabs.BodyTextToSpeechFullWithTimestamps,
    requestOptions?: TextToSpeechClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AudioWithTimestampsResponse>> {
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
      .setPath('/v1/text-to-speech/{voice_id}/with-timestamps')
      .setRequestSchema(bodyTextToSpeechFullWithTimestampsRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: audioWithTimestampsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'voice_id',
        value: voiceId,
      })
      .addQueryParam({
        key: 'enable_logging',
        value: request.enableLogging,
      })
      .addQueryParam({
        key: 'optimize_streaming_latency',
        value: request.optimizeStreamingLatency,
      })
      .addQueryParam({
        key: 'output_format',
        value: request.outputFormat,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        text: request.text,
        modelId: request.modelId,
        languageCode: request.languageCode,
        voiceSettings: request.voiceSettings,
        pronunciationDictionaryLocators: request.pronunciationDictionaryLocators,
        seed: request.seed,
        previousText: request.previousText,
        nextText: request.nextText,
        previousRequestIds: request.previousRequestIds,
        nextRequestIds: request.nextRequestIds,
        usePvcAsIvc: request.usePvcAsIvc,
        applyTextNormalization: request.applyTextNormalization,
        applyLanguageTextNormalization: request.applyLanguageTextNormalization,
        audioEffects: request.audioEffects,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AudioWithTimestampsResponse>(_request);
  }

  /**
   * Converts text into speech using a voice of your choice and returns audio as an audio stream.
   * @param {string} voiceId - ID of the voice to be used. Use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.
   * @param {ElevenLabs.StreamTextToSpeechRequest} request
   * @param {TextToSpeechClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - Streaming audio data
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.textToSpeech.stream("21m00Tcm4TlvDq8ikWAM", {
   *         text: "This is a test for the API of ElevenLabs."
   *     })
   */
  stream(
    voiceId: string,
    request: ElevenLabs.StreamTextToSpeechRequest,
    requestOptions?: TextToSpeechClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__stream(voiceId, request, requestOptions));
  }
  private async __stream(
    voiceId: string,
    request: ElevenLabs.StreamTextToSpeechRequest,
    requestOptions?: TextToSpeechClient.RequestOptions,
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
      .setPath('/v1/text-to-speech/{voice_id}/stream')
      .setRequestSchema(bodyTextToSpeechStreamRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Binary,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'voice_id',
        value: voiceId,
      })
      .addQueryParam({
        key: 'enable_logging',
        value: request.enableLogging,
      })
      .addQueryParam({
        key: 'optimize_streaming_latency',
        value: request.optimizeStreamingLatency,
      })
      .addQueryParam({
        key: 'output_format',
        value: request.outputFormat,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        text: request.text,
        modelId: request.modelId,
        languageCode: request.languageCode,
        voiceSettings: request.voiceSettings,
        pronunciationDictionaryLocators: request.pronunciationDictionaryLocators,
        seed: request.seed,
        previousText: request.previousText,
        nextText: request.nextText,
        previousRequestIds: request.previousRequestIds,
        nextRequestIds: request.nextRequestIds,
        usePvcAsIvc: request.usePvcAsIvc,
        applyTextNormalization: request.applyTextNormalization,
        applyLanguageTextNormalization: request.applyLanguageTextNormalization,
        audioEffects: request.audioEffects,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }

  /**
   * Converts text into speech using a voice of your choice and returns a stream of JSONs containing audio as a base64 encoded string together with information on when which character was spoken.
   * @param {string} voiceId - ID of the voice to be used. Use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.
   * @param {StreamTextToSpeechWithTimestampsRequest} request
   * @param {TextToSpeechClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Stream<StreamingAudioChunkWithTimestampsResponse>>} - Stream of transcription chunks
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.textToSpeech.streamWithTimestamps("21m00Tcm4TlvDq8ikWAM", {
   *         text: "This is a test for the API of ElevenLabs."
   *     })
   */
  public streamWithTimestamps(
    voiceId: string,
    request: StreamTextToSpeechWithTimestampsRequest,
    requestOptions?: TextToSpeechClient.RequestOptions,
  ): HttpResponsePromise<Stream<StreamingAudioChunkWithTimestampsResponse>> {
    return HttpResponsePromise.fromPromise(
      this.__streamWithTimestamps(voiceId, request, requestOptions),
    );
  }
  private async __streamWithTimestamps(
    voiceId: string,
    request: StreamTextToSpeechWithTimestampsRequest,
    requestOptions?: TextToSpeechClient.RequestOptions,
  ): Promise<WithRawResponse<Stream<StreamingAudioChunkWithTimestampsResponse>>> {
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
      .setPath('/v1/text-to-speech/{voice_id}/stream/with-timestamps')
      .setRequestSchema(bodyTextToSpeechStreamWithTimestampsRequest)
      .setEventShape({ type: 'json', messageTerminator: '\n' })
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: streamingAudioChunkWithTimestampsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'voice_id',
        value: voiceId,
      })
      .addQueryParam({
        key: 'enable_logging',
        value: request.enableLogging,
      })
      .addQueryParam({
        key: 'optimize_streaming_latency',
        value: request.optimizeStreamingLatency,
      })
      .addQueryParam({
        key: 'output_format',
        value: request.outputFormat,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        text: request.text,
        modelId: request.modelId,
        languageCode: request.languageCode,
        voiceSettings: request.voiceSettings,
        pronunciationDictionaryLocators: request.pronunciationDictionaryLocators,
        seed: request.seed,
        previousText: request.previousText,
        nextText: request.nextText,
        previousRequestIds: request.previousRequestIds,
        nextRequestIds: request.nextRequestIds,
        usePvcAsIvc: request.usePvcAsIvc,
        applyTextNormalization: request.applyTextNormalization,
        applyLanguageTextNormalization: request.applyLanguageTextNormalization,
        audioEffects: request.audioEffects,
      })
      .build();
    return this.client.openStream<StreamingAudioChunkWithTimestampsResponse>(_request);
  }

  public async realtime(args: TextToSpeechSocket.ConnectArgs): Promise<TextToSpeechSocket> {
    const {
      voiceId,
      authorization,
      singleUseToken,
      modelId,
      languageCode,
      enableLogging,
      outputFormat,
      inactivityTimeout,
      syncAlignment,
      autoMode,
      applyTextNormalization,
      seed,
      enableSsmlParsing,
      protocols,
      queryParams,
      headers,
      debug,
      reconnectAttempts,
      connectionTimeoutInSeconds,
      abortSignal,
      shouldReconnect,
    } = args;
    const config = this.getResolvedConfig(this.v1TextToSpeechVoiceIdStreamInputConfig);
    const baseUrl =
      (await Supplier.get(config.baseUrl)) ??
      (await Supplier.get(config.environment)) ??
      ElevenLabsEnvironment.Production;
    if (!baseUrl) {
      throw new Error('Cannot connect: no baseUrl or environment configured');
    }
    const endpoint = '/v1/text-to-speech/' + encodeURIComponent(String(voiceId)) + '/stream-input';
    const socket = new ReconnectingWebSocket({
      url: baseUrl + endpoint,
      protocols: protocols ?? [],
      queryParameters: {
        authorization: authorization,
        single_use_token: singleUseToken,
        model_id: modelId,
        language_code: languageCode,
        enable_logging: enableLogging,
        output_format: outputFormat,
        inactivity_timeout: inactivityTimeout,
        sync_alignment: syncAlignment,
        auto_mode: autoMode,
        apply_text_normalization: applyTextNormalization,
        seed: seed,
        enable_ssml_parsing: enableSsmlParsing,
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
    return new TextToSpeechSocket({
      socket,
      validateResponses: config.validation?.responseValidation ?? true,
    });
  }
}
