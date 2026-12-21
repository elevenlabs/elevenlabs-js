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
  BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost,
  bodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPostRequest,
} from '../types/BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost';
import {
  UpsertOrderItemResponse,
  upsertOrderItemResponse,
} from '../../../../../../../types/UpsertOrderItemResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { OrderId } from '../../../../../../../types/OrderId';
import {
  RemoveOrderItemResponse,
  removeOrderItemResponse,
} from '../../../../../../../types/RemoveOrderItemResponse';
import { ItemId } from '../../../../../../../types/ItemId';

export declare namespace ItemsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Items operations.
 * Provides methods to interact with Items-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ItemsClient extends BaseService {
  protected upsertConfig?: Partial<BaseClientOptions>;

  protected removeConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for upsert.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpsertConfig(config: Partial<BaseClientOptions>): this {
    this.upsertConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for remove.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRemoveConfig(config: Partial<BaseClientOptions>): this {
    this.removeConfig = config;
    return this;
  }

  /**
   * Adds or updates an order item on an open order. Returns the item ID and the quoted price.
   * @param {ElevenLabs.OrderId} orderId - The ID of the order.
   * @param {ElevenLabs.productions.orders.BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost} request
   * @param {ItemsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.UpsertOrderItemResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.productions.orders.items.upsert("orderId", {
   *         request: {
   *             item: {
   *                 mediaId: "mediaId",
   *                 sourceLanguage: "sourceLanguage",
   *                 destinationLanguages: ["destinationLanguages"],
   *                 includeCaptions: true,
   *                 includeSourceCaptions: true
   *             }
   *         }
   *     })
   */
  upsert(
    orderId: ElevenLabs.OrderId,
    request: ElevenLabs.productions.orders.BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost,
    requestOptions?: ItemsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.UpsertOrderItemResponse> {
    return HttpResponsePromise.fromPromise(this.__upsert(orderId, request, requestOptions));
  }
  private async __upsert(
    orderId: ElevenLabs.OrderId,
    request: ElevenLabs.productions.orders.BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost,
    requestOptions?: ItemsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.UpsertOrderItemResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.upsertConfig, requestOptions);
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
      .setPath('/v1/productions/orders/{order_id}/items')
      .setRequestSchema(bodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: upsertOrderItemResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'order_id',
        value: orderId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.UpsertOrderItemResponse>(_request);
  }

  /**
   * Removes an order item from an open order.
   * @param {ElevenLabs.OrderId} orderId - The ID of the order.
   * @param {ElevenLabs.ItemId} itemId - The ID of the order item.
   * @param {ItemsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.RemoveOrderItemResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.productions.orders.items.remove("orderId", "itemId")
   */
  remove(
    orderId: ElevenLabs.OrderId,
    itemId: ElevenLabs.ItemId,
    requestOptions?: ItemsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.RemoveOrderItemResponse> {
    return HttpResponsePromise.fromPromise(this.__remove(orderId, itemId, requestOptions));
  }
  private async __remove(
    orderId: ElevenLabs.OrderId,
    itemId: ElevenLabs.ItemId,
    requestOptions?: ItemsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.RemoveOrderItemResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.removeConfig, requestOptions);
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
      .setMethod('DELETE')
      .setPath('/v1/productions/orders/{order_id}/items/{item_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: removeOrderItemResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'order_id',
        value: orderId,
      })
      .addPathParam({
        key: 'item_id',
        value: itemId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.RemoveOrderItemResponse>(_request);
  }
}
