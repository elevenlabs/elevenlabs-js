import * as core from '../../../../../../../../core';
import type * as ElevenLabs from '../../../../../../..';
import { BaseService } from '../../../../../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../../../../../http/types';
import { RequestBuilder } from '../../../../../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../../../../../http/serialization/base-serializer';
import { ElevenLabsError } from '../../../../../../../../http/errors/throwable-error';
import {
  HttpResponsePromise,
  WithRawResponse,
} from '../../../../../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../../../../../http/utils/supplier';
import { ElevenLabsEnvironment } from '../../../../../../../../http/environment';
import {
  BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost,
  bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostRequest,
} from '../types/BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost';
import {
  RegisterMediaResponse,
  registerMediaResponse,
} from '../../../../../../../types/RegisterMediaResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { OrderId } from '../../../../../../../types/OrderId';
import {
  OrderMediaResponse,
  orderMediaResponse,
} from '../../../../../../../types/OrderMediaResponse';
import { MediaId } from '../../../../../../../types/MediaId';

export declare namespace MediaClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Media operations.
 * Provides methods to interact with Media-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class MediaClient extends BaseService {
  protected registerConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for register.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRegisterConfig(config: Partial<BaseClientOptions>): this {
    this.registerConfig = config;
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
   * Registers a media file with an order, either by uploading it directly or by providing a URL to fetch it from. Exactly one of `media` or `media_url` must be provided. The registered media can then be referenced when adding order items.
   * @param {ElevenLabs.OrderId} orderId - The ID of the order to which this media will be attached.
   * @param {ElevenLabs.productions.orders.BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost} request
   * @param {MediaClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.RegisterMediaResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.productions.orders.media.register("orderId", {
   *         declaredLanguage: "declaredLanguage"
   *     })
   */
  register(
    orderId: ElevenLabs.OrderId,
    request: ElevenLabs.productions.orders.BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost,
    requestOptions?: MediaClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.RegisterMediaResponse> {
    return HttpResponsePromise.fromPromise(this.__register(orderId, request, requestOptions));
  }
  private async __register(
    orderId: ElevenLabs.OrderId,
    request: ElevenLabs.productions.orders.BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost,
    requestOptions?: MediaClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.RegisterMediaResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.registerConfig, requestOptions);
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
      .setPath('/v1/productions/orders/{order_id}/media')
      .setRequestSchema(bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: registerMediaResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'order_id',
        value: orderId,
      })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.RegisterMediaResponse>(_request);
  }

  /**
   * Retrieves metadata and a time-limited download URL for a previously uploaded media file.
   * @param {ElevenLabs.OrderId} orderId - The ID of the order.
   * @param {ElevenLabs.MediaId} mediaId - The ID of the media file.
   * @param {MediaClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.OrderMediaResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.productions.orders.media.get("orderId", "mediaId")
   */
  get(
    orderId: ElevenLabs.OrderId,
    mediaId: ElevenLabs.MediaId,
    requestOptions?: MediaClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.OrderMediaResponse> {
    return HttpResponsePromise.fromPromise(this.__get(orderId, mediaId, requestOptions));
  }
  private async __get(
    orderId: ElevenLabs.OrderId,
    mediaId: ElevenLabs.MediaId,
    requestOptions?: MediaClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.OrderMediaResponse>> {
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
      .setPath('/v1/productions/orders/{order_id}/media/{media_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: orderMediaResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'order_id',
        value: orderId,
      })
      .addPathParam({
        key: 'media_id',
        value: mediaId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.OrderMediaResponse>(_request);
  }
}
