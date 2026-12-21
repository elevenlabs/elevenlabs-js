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
import {
  MediaGenerationListResponse,
  mediaGenerationListResponse,
} from '../../../../../types/MediaGenerationListResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListImageRequest } from './requests';
import {
  ImageGenerationRequest,
  imageGenerationRequestRequest,
} from '../../../../../types/ImageGenerationRequest';
import {
  MediaGenerationCreateResponse,
  mediaGenerationCreateResponse,
} from '../../../../../types/MediaGenerationCreateResponse';
import {
  MediaGenerationResponse,
  mediaGenerationResponse,
} from '../../../../../types/MediaGenerationResponse';

export declare namespace ImageClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Image operations.
 * Provides methods to interact with Image-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ImageClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for list.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListConfig(config: Partial<BaseClientOptions>): this {
    this.listConfig = config;
    return this;
  }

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
   * Sets method-level configuration for get.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetConfig(config: Partial<BaseClientOptions>): this {
    this.getConfig = config;
    return this;
  }

  /**
   * List the image generations created through this API, newest first.
   * @param {ElevenLabs.flows.ListImageRequest} request
   * @param {ImageClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.MediaGenerationListResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.flows.image.list()
   */
  list(
    request: ElevenLabs.flows.ListImageRequest = {},
    requestOptions?: ImageClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.MediaGenerationListResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.flows.ListImageRequest = {},
    requestOptions?: ImageClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.MediaGenerationListResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.listConfig, requestOptions);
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
      .setPath('/v1/flows/image')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: mediaGenerationListResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'status',
        value: request.status,
      })
      .addQueryParam({
        key: 'model_id',
        value: request.modelId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.MediaGenerationListResponse>(_request);
  }

  /**
   * Start an image generation with the selected model.
   * @param {ElevenLabs.ImageGenerationRequest} request
   * @param {ImageClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.MediaGenerationCreateResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.flows.image.create({
   *         prompt: "A corgi in a tiny lifeguard chair on a sunlit beach at golden hour, photorealistic",
   *         modelId: "gpt-image-1"
   *     })
   */
  create(
    request: ElevenLabs.ImageGenerationRequest,
    requestOptions?: ImageClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.MediaGenerationCreateResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.ImageGenerationRequest,
    requestOptions?: ImageClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.MediaGenerationCreateResponse>> {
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
      .setPath('/v1/flows/image')
      .setRequestSchema(imageGenerationRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: mediaGenerationCreateResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.MediaGenerationCreateResponse>(_request);
  }

  /**
   * Retrieve the status of an image generation, and retrieve its output URL once completed.
   * @param {string} generationId -
   * @param {ImageClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.MediaGenerationResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.flows.image.get("generationId")
   */
  get(
    generationId: string,
    requestOptions?: ImageClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.MediaGenerationResponse> {
    return HttpResponsePromise.fromPromise(this.__get(generationId, requestOptions));
  }
  private async __get(
    generationId: string,
    requestOptions?: ImageClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.MediaGenerationResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getConfig, requestOptions);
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
      .setPath('/v1/flows/image/{generation_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: mediaGenerationResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'generation_id',
        value: generationId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.MediaGenerationResponse>(_request);
  }
}
