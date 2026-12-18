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
import { HttpValidationError } from '../../../../../types/HttpValidationError';

export declare namespace PreviewClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Preview operations.
 * Provides methods to interact with Preview-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class PreviewClient extends BaseService {
  protected streamConfig?: Partial<BaseClientOptions>;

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
   * Stream a voice preview that was created via the /v1/text-to-voice/design endpoint.
   * @param {string} generatedVoiceId - The generated_voice_id to stream.
   * @param {PreviewClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - Streaming audio data
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.textToVoice.preview.stream("37HceQefKmEi3bGovXjL")
   */
  stream(
    generatedVoiceId: string,
    requestOptions?: PreviewClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__stream(generatedVoiceId, requestOptions));
  }
  private async __stream(
    generatedVoiceId: string,
    requestOptions?: PreviewClient.RequestOptions,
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
      .setMethod('GET')
      .setPath('/v1/text-to-voice/{generated_voice_id}/stream')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Binary,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'generated_voice_id',
        value: generatedVoiceId,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }
}
