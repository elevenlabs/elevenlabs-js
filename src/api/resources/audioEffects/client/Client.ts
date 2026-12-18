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
  AudioEffectsCatalogResponseModel,
  audioEffectsCatalogResponseModel,
} from '../../../types/AudioEffectsCatalogResponseModel';
import { HttpValidationError } from '../../../types/HttpValidationError';

export declare namespace AudioEffectsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for AudioEffects operations.
 * Provides methods to interact with AudioEffects-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AudioEffectsClient extends BaseService {
  protected getCatalogConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for getCatalog.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetCatalogConfig(config: Partial<BaseClientOptions>): this {
    this.getCatalogConfig = config;
    return this;
  }

  /**
   * Lists the filter presets, reverb environments, and background noises that `audio_effects` can reference in Text to Speech, Text to Dialogue, and agent configurations.
   * @param {AudioEffectsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AudioEffectsCatalogResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.audioEffects.getCatalog()
   */
  getCatalog(
    requestOptions?: AudioEffectsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AudioEffectsCatalogResponseModel> {
    return HttpResponsePromise.fromPromise(this.__getCatalog(requestOptions));
  }
  private async __getCatalog(
    requestOptions?: AudioEffectsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AudioEffectsCatalogResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getCatalogConfig, requestOptions);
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
      .setPath('/v1/audio-effects/catalog')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: audioEffectsCatalogResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AudioEffectsCatalogResponseModel>(_request);
  }
}
