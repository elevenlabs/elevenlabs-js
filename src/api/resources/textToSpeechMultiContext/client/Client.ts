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
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { ElevenLabsEnvironment } from '../../../../http/environment';
import { TextToSpeechMultiContextRealtimeApplyTextNormalization } from '../../v1TextToSpeechVoiceIdMultiStreamInput/types/TextToSpeechMultiContextRealtimeApplyTextNormalization';
import { TextToSpeechMultiContextSocket } from './Socket';
import { ReconnectingWebSocket, mergeHeaders } from '../../../../websocket/reconnecting-websocket';
import { RUNTIME } from '../../../../http/utils/runtime';

export declare namespace TextToSpeechMultiContextClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for TextToSpeechMultiContext operations.
 * Provides methods to interact with TextToSpeechMultiContext-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TextToSpeechMultiContextClient extends BaseService {
  protected v1TextToSpeechVoiceIdMultiStreamInputConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for v1TextToSpeechVoiceIdMultiStreamInput.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setV1TextToSpeechVoiceIdMultiStreamInputConfig(
    config: Partial<BaseClientOptions>,
  ): this {
    this.v1TextToSpeechVoiceIdMultiStreamInputConfig = config;
    return this;
  }

  public async realtime(
    args: TextToSpeechMultiContextSocket.ConnectArgs,
  ): Promise<TextToSpeechMultiContextSocket> {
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
    const config = this.getResolvedConfig(this.v1TextToSpeechVoiceIdMultiStreamInputConfig);
    const baseUrl =
      (await Supplier.get(config.baseUrl)) ??
      (await Supplier.get(config.environment)) ??
      ElevenLabsEnvironment.Production;
    if (!baseUrl) {
      throw new Error('Cannot connect: no baseUrl or environment configured');
    }
    const endpoint =
      '/v1/text-to-speech/' + encodeURIComponent(String(voiceId)) + '/multi-stream-input';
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
    return new TextToSpeechMultiContextSocket({
      socket,
      validateResponses: config.validation?.responseValidation ?? true,
    });
  }
}
