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
import { bodyGenerateCompositionPlanV1MusicPlanPostRequest } from '../types/BodyGenerateCompositionPlanV1MusicPlanPost';
import {
  CreateCompositionPlanResponse,
  createCompositionPlanResponse,
} from '../types/CreateCompositionPlanResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { BodyGenerateCompositionPlanV1MusicPlanPost } from './requests';

export declare namespace CompositionPlanClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for CompositionPlan operations.
 * Provides methods to interact with CompositionPlan-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class CompositionPlanClient extends BaseService {
  protected createConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for create.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateConfig(config: Partial<BaseClientOptions>): this {
    this.createConfig = config;
    return this;
  }

  /**
   * Create a composition plan for music generation. Usage of this endpoint does not cost any credits but is subject to rate limiting depending on your tier.
   * @param {ElevenLabs.music.BodyGenerateCompositionPlanV1MusicPlanPost} request
   * @param {CompositionPlanClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.music.CreateCompositionPlanResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.music.compositionPlan.create({
   *         prompt: "prompt"
   *     })
   */
  create(
    request: ElevenLabs.music.BodyGenerateCompositionPlanV1MusicPlanPost,
    requestOptions?: CompositionPlanClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.music.CreateCompositionPlanResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.music.BodyGenerateCompositionPlanV1MusicPlanPost,
    requestOptions?: CompositionPlanClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.music.CreateCompositionPlanResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.createConfig, requestOptions);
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
      .setPath('/v1/music/plan')
      .setRequestSchema(bodyGenerateCompositionPlanV1MusicPlanPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: createCompositionPlanResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'enable_logging',
        value: request.enableLogging,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        prompt: request.prompt,
        musicLengthMs: request.musicLengthMs,
        sourceCompositionPlan: request.sourceCompositionPlan,
        modelId: request.modelId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.music.CreateCompositionPlanResponse>(
      _request,
    );
  }
}
