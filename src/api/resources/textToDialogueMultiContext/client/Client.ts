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
import { TextToDialogueMultiContextRealtimeApplyTextNormalization } from '../../v1TextToDialogueMultiStreamInput/types/TextToDialogueMultiContextRealtimeApplyTextNormalization';
import { TextToDialogueMultiContextSocket } from './Socket';
import { ReconnectingWebSocket, mergeHeaders } from '../../../../websocket/reconnecting-websocket';
import { RUNTIME } from '../../../../http/utils/runtime';

export declare namespace TextToDialogueMultiContextClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for TextToDialogueMultiContext operations.
 * Provides methods to interact with TextToDialogueMultiContext-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TextToDialogueMultiContextClient extends BaseService {
  protected v1TextToDialogueMultiStreamInputConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for v1TextToDialogueMultiStreamInput.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setV1TextToDialogueMultiStreamInputConfig(config: Partial<BaseClientOptions>): this {
    this.v1TextToDialogueMultiStreamInputConfig = config;
    return this;
  }

  public async realtime(
    args: TextToDialogueMultiContextSocket.ConnectArgs = {},
  ): Promise<TextToDialogueMultiContextSocket> {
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
    const config = this.getResolvedConfig(this.v1TextToDialogueMultiStreamInputConfig);
    const baseUrl =
      (await Supplier.get(config.baseUrl)) ??
      (await Supplier.get(config.environment)) ??
      ElevenLabsEnvironment.Production;
    if (!baseUrl) {
      throw new Error('Cannot connect: no baseUrl or environment configured');
    }
    const endpoint = '/v1/text-to-dialogue/multi-stream-input';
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
          'X-Fern-SDK-Version': '3.0.903',
          'User-Agent': '@elevenlabs/elevenlabs-js/3.0.903',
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
    return new TextToDialogueMultiContextSocket({
      socket,
      validateResponses: config.validation?.responseValidation ?? true,
    });
  }
}
