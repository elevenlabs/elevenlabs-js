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
  BodyVoiceChangerV1VoiceChangerVoiceIdPost,
  bodyVoiceChangerV1VoiceChangerVoiceIdPostRequest,
} from '../types/BodyVoiceChangerV1VoiceChangerVoiceIdPost';
import { HttpValidationError } from '../../../types/HttpValidationError';
import {
  BodySpeechToSpeechStreamingV1SpeechToSpeechVoiceIdStreamPost,
  BodySpeechToSpeechV1SpeechToSpeechVoiceIdPost,
} from './requests';
import {
  BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost,
  bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest,
} from '../types/BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost';

export declare namespace SpeechToSpeechClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for SpeechToSpeech operations.
 * Provides methods to interact with SpeechToSpeech-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SpeechToSpeechClient extends BaseService {
  protected convertConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for stream.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setStreamConfig(config: Partial<BaseClientOptions>): this {
    this.streamConfig = config;
    return this;
  }

  /**
   * Transform audio from one voice to another. Maintain full control over emotion, timing and delivery.
   * @param {string} voiceId - ID of the voice to be used. Use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.
   * @param {ElevenLabs.BodySpeechToSpeechV1SpeechToSpeechVoiceIdPost} request
   * @param {SpeechToSpeechClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - The generated audio file
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.speechToSpeech.convert("21m00Tcm4TlvDq8ikWAM", {
   *         audio: fs.createReadStream("/path/to/your/file")
   *     })
   */
  convert(
    voiceId: string,
    request: ElevenLabs.BodySpeechToSpeechV1SpeechToSpeechVoiceIdPost,
    requestOptions?: SpeechToSpeechClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__convert(voiceId, request, requestOptions));
  }
  private async __convert(
    voiceId: string,
    request: ElevenLabs.BodySpeechToSpeechV1SpeechToSpeechVoiceIdPost,
    requestOptions?: SpeechToSpeechClient.RequestOptions,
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
      .setPath('/v1/voice-changer/{voice_id}')
      .setRequestSchema(bodyVoiceChangerV1VoiceChangerVoiceIdPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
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
      .addBody({
        audio: request.audio,
        modelId: request.modelId,
        voiceSettings: request.voiceSettings,
        seed: request.seed,
        removeBackgroundNoise: request.removeBackgroundNoise,
        fileFormat: request.fileFormat,
        voiceChangerMode: request.voiceChangerMode,
        pitchShiftSemitones: request.pitchShiftSemitones,
        accentStrength: request.accentStrength,
        melodyStrength: request.melodyStrength,
        cadenceStrength: request.cadenceStrength,
        targetAccent: request.targetAccent,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }

  /**
   * Stream audio from one voice to another. Maintain full control over emotion, timing and delivery.
   * @param {string} voiceId - ID of the voice to be used. Use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.
   * @param {ElevenLabs.BodySpeechToSpeechStreamingV1SpeechToSpeechVoiceIdStreamPost} request
   * @param {SpeechToSpeechClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - Streaming audio data
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.speechToSpeech.stream("21m00Tcm4TlvDq8ikWAM", {
   *         audio: fs.createReadStream("/path/to/your/file")
   *     })
   */
  stream(
    voiceId: string,
    request: ElevenLabs.BodySpeechToSpeechStreamingV1SpeechToSpeechVoiceIdStreamPost,
    requestOptions?: SpeechToSpeechClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__stream(voiceId, request, requestOptions));
  }
  private async __stream(
    voiceId: string,
    request: ElevenLabs.BodySpeechToSpeechStreamingV1SpeechToSpeechVoiceIdStreamPost,
    requestOptions?: SpeechToSpeechClient.RequestOptions,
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
      .setPath('/v1/voice-changer/{voice_id}/stream')
      .setRequestSchema(bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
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
      .addBody({
        audio: request.audio,
        modelId: request.modelId,
        voiceSettings: request.voiceSettings,
        seed: request.seed,
        removeBackgroundNoise: request.removeBackgroundNoise,
        fileFormat: request.fileFormat,
        voiceChangerMode: request.voiceChangerMode,
        pitchShiftSemitones: request.pitchShiftSemitones,
        accentStrength: request.accentStrength,
        melodyStrength: request.melodyStrength,
        cadenceStrength: request.cadenceStrength,
        targetAccent: request.targetAccent,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }
}
