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
import { bodyVideoToMusicV1MusicVideoToMusicPostRequest } from '../types/BodyVideoToMusicV1MusicVideoToMusicPost';
import {
  BodyComposeMusicV1MusicPost,
  BodyComposeMusicWithADetailedResponseV1MusicDetailedPost,
  BodyStemSeparationV1MusicStemSeparationPost,
  BodyStreamComposedMusicV1MusicStreamPost,
  BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost,
  BodyVideoToMusicV1MusicVideoToMusicPost,
} from './requests';
import { bodyComposeMusicV1MusicPostRequest } from '../types/BodyComposeMusicV1MusicPost';
import { HttpValidationError } from '../../../types/HttpValidationError';
import { bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest } from '../types/BodyComposeMusicWithADetailedResponseV1MusicDetailedPost';
import { bodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostRequest } from '../types/BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost';
import { bodyStreamComposedMusicV1MusicStreamPostRequest } from '../types/BodyStreamComposedMusicV1MusicStreamPost';
import {
  BodyUploadMusicV1MusicUploadPost,
  bodyUploadMusicV1MusicUploadPostRequest,
} from '../types/BodyUploadMusicV1MusicUploadPost';
import { MusicUploadResponse, musicUploadResponse } from '../../../types/MusicUploadResponse';
import { bodyStemSeparationV1MusicStemSeparationPostRequest } from '../types/BodyStemSeparationV1MusicStemSeparationPost';
import { CompositionPlanClient } from '../resources/compositionPlan/client/Client';
import { FinetunesClient } from '../resources/finetunes/client/Client';

export declare namespace MusicClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Music operations.
 * Provides methods to interact with Music-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class MusicClient extends BaseService {
  protected _compositionPlan: CompositionPlanClient | undefined;
  protected _finetunes: FinetunesClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get compositionPlan(): CompositionPlanClient {
    return (this._compositionPlan ??= new CompositionPlanClient(this._options));
  }

  public get finetunes(): FinetunesClient {
    return (this._finetunes ??= new FinetunesClient(this._options));
  }

  protected videoToMusicConfig?: Partial<BaseClientOptions>;

  protected composeConfig?: Partial<BaseClientOptions>;

  protected composeDetailedConfig?: Partial<BaseClientOptions>;

  protected composeDetailedStreamConfig?: Partial<BaseClientOptions>;

  protected streamConfig?: Partial<BaseClientOptions>;

  protected uploadConfig?: Partial<BaseClientOptions>;

  protected separateStemsConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for videoToMusic.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setVideoToMusicConfig(config: Partial<BaseClientOptions>): this {
    this.videoToMusicConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for compose.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setComposeConfig(config: Partial<BaseClientOptions>): this {
    this.composeConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for composeDetailed.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setComposeDetailedConfig(config: Partial<BaseClientOptions>): this {
    this.composeDetailedConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for composeDetailedStream.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setComposeDetailedStreamConfig(config: Partial<BaseClientOptions>): this {
    this.composeDetailedStreamConfig = config;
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
   * Sets method-level configuration for upload.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUploadConfig(config: Partial<BaseClientOptions>): this {
    this.uploadConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for separateStems.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSeparateStemsConfig(config: Partial<BaseClientOptions>): this {
    this.separateStemsConfig = config;
    return this;
  }

  /**
   * Generate background music from one or more video files. Videos are combined in order. Optional description and style tags influence the generated music.
   * @param {ElevenLabs.BodyVideoToMusicV1MusicVideoToMusicPost} request
   * @param {MusicClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - Generated audio file matching the video. Content-Type and file extension depend on the output_format parameter (default mp3).
   *
   * @throws {@link ElevenLabs.ForbiddenError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.music.videoToMusic({
   *         videos: [fs.createReadStream("/path/to/your/file")]
   *     })
   */
  videoToMusic(
    request: ElevenLabs.BodyVideoToMusicV1MusicVideoToMusicPost,
    requestOptions?: MusicClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__videoToMusic(request, requestOptions));
  }
  private async __videoToMusic(
    request: ElevenLabs.BodyVideoToMusicV1MusicVideoToMusicPost,
    requestOptions?: MusicClient.RequestOptions,
  ): Promise<WithRawResponse<ReadableStream<Uint8Array>>> {
    const resolvedConfig = this.getResolvedConfig(this.videoToMusicConfig, requestOptions);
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
      .setPath('/v1/music/video-to-music')
      .setRequestSchema(bodyVideoToMusicV1MusicVideoToMusicPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Binary,
        status: 200,
      })
      .setDeclaredErrorStatuses([403, 422])
      .addQueryParam({
        key: 'output_format',
        value: request.outputFormat,
      })
      .addQueryParam({
        key: 'enable_logging',
        value: request.enableLogging,
      })
      .addBody({
        videos: request.videos,
        description: request.description,
        tags: request.tags,
        modelId: request.modelId,
        addSfx: request.addSfx,
        separateTracks: request.separateTracks,
        useAudioAsReference: request.useAudioAsReference,
        finetuneId: request.finetuneId,
        finetuneStrength: request.finetuneStrength,
        signWithC2Pa: request.signWithC2Pa,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }

  /**
   * Compose a song from a prompt or a composition plan.
   * @param {ElevenLabs.BodyComposeMusicV1MusicPost} request
   * @param {MusicClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - The generated audio file in the format specified
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.music.compose()
   */
  compose(
    request: ElevenLabs.BodyComposeMusicV1MusicPost = {},
    requestOptions?: MusicClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__compose(request, requestOptions));
  }
  private async __compose(
    request: ElevenLabs.BodyComposeMusicV1MusicPost = {},
    requestOptions?: MusicClient.RequestOptions,
  ): Promise<WithRawResponse<ReadableStream<Uint8Array>>> {
    const resolvedConfig = this.getResolvedConfig(this.composeConfig, requestOptions);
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
      .setPath('/v1/music')
      .setRequestSchema(bodyComposeMusicV1MusicPostRequest)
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
        prompt: request.prompt,
        compositionPlan: request.compositionPlan,
        musicLengthMs: request.musicLengthMs,
        modelId: request.modelId,
        seed: request.seed,
        forceInstrumental: request.forceInstrumental,
        finetuneId: request.finetuneId,
        finetuneStrength: request.finetuneStrength,
        respectSectionsDurations: request.respectSectionsDurations,
        storeForInpainting: request.storeForInpainting,
        signWithC2Pa: request.signWithC2Pa,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }

  /**
   * Compose a song from a prompt or a composition plan.
   * @param {ElevenLabs.BodyComposeMusicWithADetailedResponseV1MusicDetailedPost} request
   * @param {MusicClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - Multipart/mixed response with JSON metadata and binary audio file
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.music.composeDetailed()
   */
  composeDetailed(
    request: ElevenLabs.BodyComposeMusicWithADetailedResponseV1MusicDetailedPost = {},
    requestOptions?: MusicClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__composeDetailed(request, requestOptions));
  }
  private async __composeDetailed(
    request: ElevenLabs.BodyComposeMusicWithADetailedResponseV1MusicDetailedPost = {},
    requestOptions?: MusicClient.RequestOptions,
  ): Promise<WithRawResponse<ReadableStream<Uint8Array>>> {
    const resolvedConfig = this.getResolvedConfig(this.composeDetailedConfig, requestOptions);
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
      .setPath('/v1/music/detailed')
      .setRequestSchema(bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest)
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
        prompt: request.prompt,
        compositionPlan: request.compositionPlan,
        musicLengthMs: request.musicLengthMs,
        modelId: request.modelId,
        seed: request.seed,
        forceInstrumental: request.forceInstrumental,
        finetuneId: request.finetuneId,
        finetuneStrength: request.finetuneStrength,
        respectSectionsDurations: request.respectSectionsDurations,
        storeForInpainting: request.storeForInpainting,
        withTimestamps: request.withTimestamps,
        withWaveformVisual: request.withWaveformVisual,
        signWithC2Pa: request.signWithC2Pa,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }

  /**
   * Stream a song and its detailed metadata using Server-Sent Events (SSE).
   * @param {BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost} request
   * @param {MusicClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Stream<string>>} - Server-Sent Events for composition plan, song metadata, audio chunks with optional word timestamps and visual waveform, and completion.
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.music.composeDetailedStream()
   */
  public composeDetailedStream(
    request: BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost = {},
    requestOptions?: MusicClient.RequestOptions,
  ): HttpResponsePromise<Stream<string>> {
    return HttpResponsePromise.fromPromise(this.__composeDetailedStream(request, requestOptions));
  }
  private async __composeDetailedStream(
    request: BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost = {},
    requestOptions?: MusicClient.RequestOptions,
  ): Promise<WithRawResponse<Stream<string>>> {
    const resolvedConfig = this.getResolvedConfig(this.composeDetailedStreamConfig, requestOptions);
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
      .setPath('/v1/music/detailed/stream')
      .setRequestSchema(
        bodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostRequest,
      )
      .setEventShape({ type: 'sse', rawText: true })
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.string(),
        contentType: ContentType.EventStream,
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
      .addHeaderParam({ key: 'Accept', value: 'text/event-stream' })
      .addBody({
        prompt: request.prompt,
        compositionPlan: request.compositionPlan,
        musicLengthMs: request.musicLengthMs,
        modelId: request.modelId,
        seed: request.seed,
        forceInstrumental: request.forceInstrumental,
        finetuneId: request.finetuneId,
        finetuneStrength: request.finetuneStrength,
        storeForInpainting: request.storeForInpainting,
        withTimestamps: request.withTimestamps,
        withWaveformVisual: request.withWaveformVisual,
      })
      .build();
    return this.client.openStream<string>(_request);
  }

  /**
   * Stream a composed song from a prompt or a composition plan.
   * @param {ElevenLabs.BodyStreamComposedMusicV1MusicStreamPost} request
   * @param {MusicClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - Streaming audio data in the format specified
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.music.stream()
   */
  stream(
    request: ElevenLabs.BodyStreamComposedMusicV1MusicStreamPost = {},
    requestOptions?: MusicClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__stream(request, requestOptions));
  }
  private async __stream(
    request: ElevenLabs.BodyStreamComposedMusicV1MusicStreamPost = {},
    requestOptions?: MusicClient.RequestOptions,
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
      .setPath('/v1/music/stream')
      .setRequestSchema(bodyStreamComposedMusicV1MusicStreamPostRequest)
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
        prompt: request.prompt,
        compositionPlan: request.compositionPlan,
        musicLengthMs: request.musicLengthMs,
        modelId: request.modelId,
        seed: request.seed,
        forceInstrumental: request.forceInstrumental,
        finetuneId: request.finetuneId,
        finetuneStrength: request.finetuneStrength,
        storeForInpainting: request.storeForInpainting,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }

  /**
   * Upload a music file to be later used for inpainting. Price for uploading is the same as the one for song generation. All uploaded content gets inspected for copyright infringement. If copyrighted content is detected, half of the request cost is still charged.
   * @param {ElevenLabs.BodyUploadMusicV1MusicUploadPost} request
   * @param {MusicClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.MusicUploadResponse>} - Successfully uploaded music file with optional composition plan
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.music.upload({
   *         file: fs.createReadStream("/path/to/your/file")
   *     })
   */
  upload(
    request: ElevenLabs.BodyUploadMusicV1MusicUploadPost,
    requestOptions?: MusicClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.MusicUploadResponse> {
    return HttpResponsePromise.fromPromise(this.__upload(request, requestOptions));
  }
  private async __upload(
    request: ElevenLabs.BodyUploadMusicV1MusicUploadPost,
    requestOptions?: MusicClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.MusicUploadResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.uploadConfig, requestOptions);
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
      .setPath('/v1/music/upload')
      .setRequestSchema(bodyUploadMusicV1MusicUploadPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: musicUploadResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.MusicUploadResponse>(_request);
  }

  /**
   * Separate an audio file into individual stems. This endpoint might have high latency, depending on the length of the audio file.
   * @param {ElevenLabs.BodyStemSeparationV1MusicStemSeparationPost} request
   * @param {MusicClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - ZIP archive containing separated audio stems. Each stem is provided as a separate audio file in the requested output format.
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.music.separateStems({
   *         file: fs.createReadStream("/path/to/your/file")
   *     })
   */
  separateStems(
    request: ElevenLabs.BodyStemSeparationV1MusicStemSeparationPost,
    requestOptions?: MusicClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__separateStems(request, requestOptions));
  }
  private async __separateStems(
    request: ElevenLabs.BodyStemSeparationV1MusicStemSeparationPost,
    requestOptions?: MusicClient.RequestOptions,
  ): Promise<WithRawResponse<ReadableStream<Uint8Array>>> {
    const resolvedConfig = this.getResolvedConfig(this.separateStemsConfig, requestOptions);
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
      .setPath('/v1/music/stem-separation')
      .setRequestSchema(bodyStemSeparationV1MusicStemSeparationPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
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
      .addBody({
        file: request.file,
        stemVariationId: request.stemVariationId,
        signWithC2Pa: request.signWithC2Pa,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }
}
