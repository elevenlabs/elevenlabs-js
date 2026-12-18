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
import { TranslationRealtimeInputFormat } from '../../v1TranslationRealtime/types/TranslationRealtimeInputFormat';
import { TranslationRealtimeOutputFormat } from '../../v1TranslationRealtime/types/TranslationRealtimeOutputFormat';
import { TranslationRealtimeTtsModelId } from '../../v1TranslationRealtime/types/TranslationRealtimeTtsModelId';
import { TranslationRealtimeSttModelId } from '../../v1TranslationRealtime/types/TranslationRealtimeSttModelId';
import { TranslationRealtimeApplyTextNormalization } from '../../v1TranslationRealtime/types/TranslationRealtimeApplyTextNormalization';
import { TranslationRealtimeEagerness } from '../../v1TranslationRealtime/types/TranslationRealtimeEagerness';
import { TranslationSocket } from './Socket';
import { ReconnectingWebSocket, mergeHeaders } from '../../../../websocket/reconnecting-websocket';
import { RUNTIME } from '../../../../http/utils/runtime';

export declare namespace TranslationClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Translation operations.
 * Provides methods to interact with Translation-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TranslationClient extends BaseService {
  protected v1TranslationRealtimeConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for v1TranslationRealtime.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setV1TranslationRealtimeConfig(config: Partial<BaseClientOptions>): this {
    this.v1TranslationRealtimeConfig = config;
    return this;
  }

  public async realtime(args: TranslationSocket.ConnectArgs): Promise<TranslationSocket> {
    const {
      authorization,
      targetLanguage,
      sourceLanguage,
      voiceId,
      inputFormat,
      outputFormat,
      ttsModelId,
      sttModelId,
      applyTextNormalization,
      pronunciationDictionaryLocators,
      eagerness,
      clientSessionId,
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
    const config = this.getResolvedConfig(this.v1TranslationRealtimeConfig);
    const baseUrl =
      (await Supplier.get(config.baseUrl)) ??
      (await Supplier.get(config.environment)) ??
      ElevenLabsEnvironment.Production;
    if (!baseUrl) {
      throw new Error('Cannot connect: no baseUrl or environment configured');
    }
    const endpoint = '/v1/translation/realtime';
    const socket = new ReconnectingWebSocket({
      url: baseUrl + endpoint,
      protocols: protocols ?? [],
      queryParameters: {
        authorization: authorization,
        target_language: targetLanguage,
        source_language: sourceLanguage,
        voice_id: voiceId,
        input_format: inputFormat,
        output_format: outputFormat,
        tts_model_id: ttsModelId,
        stt_model_id: sttModelId,
        apply_text_normalization: applyTextNormalization,
        pronunciation_dictionary_locators: pronunciationDictionaryLocators,
        eagerness: eagerness,
        client_session_id: clientSessionId,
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
    return new TranslationSocket({
      socket,
      validateResponses: config.validation?.responseValidation ?? true,
    });
  }
}
