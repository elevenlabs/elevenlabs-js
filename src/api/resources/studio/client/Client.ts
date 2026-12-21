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
import { bodyCreatePodcastV1StudioPodcastsPostRequest } from '../types/BodyCreatePodcastV1StudioPodcastsPost';
import {
  PodcastProjectResponseModel,
  podcastProjectResponseModel,
} from '../../../types/PodcastProjectResponseModel';
import { HttpValidationError } from '../../../types/HttpValidationError';
import { BodyCreatePodcastV1StudioPodcastsPost } from './requests';
import { ProjectsClient } from '../resources/projects/client/Client';

export declare namespace StudioClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Studio operations.
 * Provides methods to interact with Studio-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class StudioClient extends BaseService {
  protected _projects: ProjectsClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get projects(): ProjectsClient {
    return (this._projects ??= new ProjectsClient(this._options));
  }

  protected createPodcastConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for createPodcast.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreatePodcastConfig(config: Partial<BaseClientOptions>): this {
    this.createPodcastConfig = config;
    return this;
  }

  /**
   * Create and auto-convert a podcast project. Currently, the LLM cost is covered by us but you will still be charged for the audio generation. In the future, you will be charged for both the LLM and audio generation costs.
   * @param {ElevenLabs.BodyCreatePodcastV1StudioPodcastsPost} request
   * @param {StudioClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.PodcastProjectResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.createPodcast({
   *         modelId: "eleven_multilingual_v2",
   *         mode: {
   *             conversation: {
   *                 hostVoiceId: "hostVoiceId",
   *                 guestVoiceId: "guestVoiceId"
   *             }
   *         },
   *         source: {
   *             type: "text",
   *             text: "text"
   *         }
   *     })
   */
  createPodcast(
    request: ElevenLabs.BodyCreatePodcastV1StudioPodcastsPost,
    requestOptions?: StudioClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.PodcastProjectResponseModel> {
    return HttpResponsePromise.fromPromise(this.__createPodcast(request, requestOptions));
  }
  private async __createPodcast(
    request: ElevenLabs.BodyCreatePodcastV1StudioPodcastsPost,
    requestOptions?: StudioClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.PodcastProjectResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.createPodcastConfig, requestOptions);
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
      .setPath('/v1/studio/podcasts')
      .setRequestSchema(bodyCreatePodcastV1StudioPodcastsPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: podcastProjectResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({
        key: 'safety-identifier',
        value: request.safetyIdentifier,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        modelId: request.modelId,
        mode: request.mode,
        source: request.source,
        qualityPreset: request.qualityPreset,
        durationScale: request.durationScale,
        language: request.language,
        intro: request.intro,
        outro: request.outro,
        instructionsPrompt: request.instructionsPrompt,
        highlights: request.highlights,
        callbackUrl: request.callbackUrl,
        applyTextNormalization: request.applyTextNormalization,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.PodcastProjectResponseModel>(_request);
  }
}
