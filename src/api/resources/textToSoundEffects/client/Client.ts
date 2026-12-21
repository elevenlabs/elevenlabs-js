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
import { createSoundEffectRequestRequest } from '../types/CreateSoundEffectRequest';
import { HttpValidationError } from '../../../types/HttpValidationError';
import { CreateSoundEffectRequest } from './requests';

export declare namespace TextToSoundEffectsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for TextToSoundEffects operations.
 * Provides methods to interact with TextToSoundEffects-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TextToSoundEffectsClient extends BaseService {
  protected convertConfig?: Partial<BaseClientOptions>;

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
   * Turn text into sound effects for your videos, voice-overs or video games using the most advanced sound effects models in the world.
   * @param {ElevenLabs.CreateSoundEffectRequest} request
   * @param {TextToSoundEffectsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - The generated sound effect audio, encoded in the specified `output_format`.
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.textToSoundEffects.convert({
   *         text: "A large, ancient wooden door slowly opening in an eerie, abandoned castle.."
   *     })
   */
  convert(
    request: ElevenLabs.CreateSoundEffectRequest,
    requestOptions?: TextToSoundEffectsClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__convert(request, requestOptions));
  }
  private async __convert(
    request: ElevenLabs.CreateSoundEffectRequest,
    requestOptions?: TextToSoundEffectsClient.RequestOptions,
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
      .setPath('/v1/sound-generation')
      .setRequestSchema(createSoundEffectRequestRequest)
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
        text: request.text,
        loop: request.loop,
        durationSeconds: request.durationSeconds,
        promptInfluence: request.promptInfluence,
        modelId: request.modelId,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }
}
