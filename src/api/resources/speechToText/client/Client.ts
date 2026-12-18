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
import { bodySpeechToTextV1SpeechToTextPostRequest } from '../types/BodySpeechToTextV1SpeechToTextPost';
import {
  ConvertSpeechToTextResponse,
  convertSpeechToTextResponse,
} from '../types/ConvertSpeechToTextResponse';
import { HttpValidationError } from '../../../types/HttpValidationError';
import { BodySpeechToTextV1SpeechToTextPost } from './requests';
import { SpeechToTextRealtimeModelId } from '../../v1SpeechToTextRealtime/types/SpeechToTextRealtimeModelId';
import { SpeechToTextRealtimeCommitStrategy } from '../../v1SpeechToTextRealtime/types/SpeechToTextRealtimeCommitStrategy';
import { V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetection } from '../../v1SpeechToTextRealtime/types/V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetection';
import { V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityRedaction } from '../../v1SpeechToTextRealtime/types/V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityRedaction';
import { SpeechToTextRealtimeEntityRedactionMode } from '../../v1SpeechToTextRealtime/types/SpeechToTextRealtimeEntityRedactionMode';
import { SpeechToTextSocket } from './Socket';
import { ReconnectingWebSocket, mergeHeaders } from '../../../../websocket/reconnecting-websocket';
import { RUNTIME } from '../../../../http/utils/runtime';
import { TranscriptsClient } from '../resources/transcripts/client/Client';

export declare namespace SpeechToTextClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for SpeechToText operations.
 * Provides methods to interact with SpeechToText-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SpeechToTextClient extends BaseService {
  protected _transcripts: TranscriptsClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get transcripts(): TranscriptsClient {
    return (this._transcripts ??= new TranscriptsClient(this._options));
  }

  protected convertConfig?: Partial<BaseClientOptions>;

  protected v1SpeechToTextRealtimeConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for v1SpeechToTextRealtime.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setV1SpeechToTextRealtimeConfig(config: Partial<BaseClientOptions>): this {
    this.v1SpeechToTextRealtimeConfig = config;
    return this;
  }

  /**
   * Transcribe an audio or video file. If webhook is set to true, the request will be processed asynchronously and results sent to configured webhooks. When use_multi_channel is true and the provided audio has multiple channels, a 'transcripts' object with separate transcripts for each channel is returned; set multichannel_output_style='combined' to instead receive a single transcript with all channels merged and sorted by time. Otherwise, returns a single transcript. The optional webhook_metadata parameter allows you to attach custom data that will be included in webhook responses for request correlation and tracking.
   * @param {ElevenLabs.BodySpeechToTextV1SpeechToTextPost} request
   * @param {SpeechToTextClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ConvertSpeechToTextResponse>} - Synchronous transcription result
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.speechToText.convert({
   *         modelId: "scribe_v2"
   *     })
   */
  convert(
    request: ElevenLabs.BodySpeechToTextV1SpeechToTextPost,
    requestOptions?: SpeechToTextClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ConvertSpeechToTextResponse> {
    return HttpResponsePromise.fromPromise(this.__convert(request, requestOptions));
  }
  private async __convert(
    request: ElevenLabs.BodySpeechToTextV1SpeechToTextPost,
    requestOptions?: SpeechToTextClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ConvertSpeechToTextResponse>> {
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
      .setPath('/v1/speech-to-text')
      .setRequestSchema(bodySpeechToTextV1SpeechToTextPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: convertSpeechToTextResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 202,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'token',
        value: request.token,
      })
      .addQueryParam({
        key: 'enable_logging',
        value: request.enableLogging,
      })
      .addBody({
        modelId: request.modelId,
        file: request.file,
        languageCode: request.languageCode,
        secondaryLanguageCodes: request.secondaryLanguageCodes,
        numbersFormat: request.numbersFormat,
        transcriptEdit: request.transcriptEdit,
        tagAudioEvents: request.tagAudioEvents,
        numSpeakers: request.numSpeakers,
        timestampsGranularity: request.timestampsGranularity,
        diarize: request.diarize,
        diarizationThreshold: request.diarizationThreshold,
        additionalFormats: request.additionalFormats,
        fileFormat: request.fileFormat,
        sourceUrl: request.sourceUrl,
        webhook: request.webhook,
        webhookId: request.webhookId,
        temperature: request.temperature,
        seed: request.seed,
        useMultiChannel: request.useMultiChannel,
        multichannelOutputStyle: request.multichannelOutputStyle,
        webhookMetadata: request.webhookMetadata,
        entityDetection: request.entityDetection,
        noVerbatim: request.noVerbatim,
        useSpeakerLibrary: request.useSpeakerLibrary,
        detectSpeakerRoles: request.detectSpeakerRoles,
        inferSpeakerNames: request.inferSpeakerNames,
        entityRedaction: request.entityRedaction,
        entityRedactionMode: request.entityRedactionMode,
        keyterms: request.keyterms,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ConvertSpeechToTextResponse>(_request);
  }

  public async realtime(args: SpeechToTextSocket.ConnectArgs): Promise<SpeechToTextSocket> {
    const {
      modelId,
      token,
      audioFormat,
      numChannels,
      useMultiChannel,
      languageCode,
      secondaryLanguages,
      commitStrategy,
      endOfTurnThreshold,
      eagerEndOfTurnThreshold,
      vadThreshold,
      vadSilenceThresholdSecs,
      minSpeechDurationMs,
      minSilenceDurationMs,
      includeTimestamps,
      includeLanguageDetection,
      keyterms,
      noVerbatim,
      multilangMode,
      diarize,
      inferSpeakerNames,
      entityDetection,
      entityRedaction,
      entityRedactionMode,
      transcriptEdit,
      filterBackgroundAudio,
      keepaliveIntervalMs,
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
    const config = this.getResolvedConfig(this.v1SpeechToTextRealtimeConfig);
    const baseUrl =
      (await Supplier.get(config.baseUrl)) ??
      (await Supplier.get(config.environment)) ??
      ElevenLabsEnvironment.Production;
    if (!baseUrl) {
      throw new Error('Cannot connect: no baseUrl or environment configured');
    }
    const endpoint = '/v1/speech-to-text/realtime';
    const socket = new ReconnectingWebSocket({
      url: baseUrl + endpoint,
      protocols: protocols ?? [],
      queryParameters: {
        model_id: modelId,
        token: token,
        audio_format: audioFormat,
        num_channels: numChannels,
        use_multi_channel: useMultiChannel,
        language_code: languageCode,
        secondary_languages: secondaryLanguages,
        commit_strategy: commitStrategy,
        end_of_turn_threshold: endOfTurnThreshold,
        eager_end_of_turn_threshold: eagerEndOfTurnThreshold,
        vad_threshold: vadThreshold,
        vad_silence_threshold_secs: vadSilenceThresholdSecs,
        min_speech_duration_ms: minSpeechDurationMs,
        min_silence_duration_ms: minSilenceDurationMs,
        include_timestamps: includeTimestamps,
        include_language_detection: includeLanguageDetection,
        keyterms: keyterms,
        no_verbatim: noVerbatim,
        multilang_mode: multilangMode,
        diarize: diarize,
        infer_speaker_names: inferSpeakerNames,
        entity_detection: entityDetection,
        entity_redaction: entityRedaction,
        entity_redaction_mode: entityRedactionMode,
        transcript_edit: transcriptEdit,
        filter_background_audio: filterBackgroundAudio,
        keepalive_interval_ms: keepaliveIntervalMs,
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
    return new SpeechToTextSocket({
      socket,
      validateResponses: config.validation?.responseValidation ?? true,
    });
  }
}
