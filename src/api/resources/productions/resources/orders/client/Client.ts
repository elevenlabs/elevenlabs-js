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
import { ListOrdersResponse, listOrdersResponse } from '../../../../../types/ListOrdersResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListOrdersRequest } from './requests';
import {
  CreateOrderRequest,
  createOrderRequestRequest,
} from '../../../../../types/CreateOrderRequest';
import { CreateOrderResponse, createOrderResponse } from '../../../../../types/CreateOrderResponse';
import { OrderResponse, orderResponse } from '../../../../../types/OrderResponse';
import { OrderId } from '../../../../../types/OrderId';
import {
  BodyUpdateOrderV1ProductionsOrdersOrderIdPatch,
  bodyUpdateOrderV1ProductionsOrdersOrderIdPatchRequest,
} from '../types/BodyUpdateOrderV1ProductionsOrdersOrderIdPatch';
import { UpdateOrderResponse, updateOrderResponse } from '../../../../../types/UpdateOrderResponse';
import { SubmitOrderResponse, submitOrderResponse } from '../../../../../types/SubmitOrderResponse';
import { MediaClient } from '../resources/media/client/Client';
import { ItemsClient } from '../resources/items/client/Client';
import { DeliverablesClient } from '../resources/deliverables/client/Client';
import { LanguagesClient } from '../resources/languages/client/Client';

export declare namespace OrdersClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Orders operations.
 * Provides methods to interact with Orders-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class OrdersClient extends BaseService {
  protected _media: MediaClient | undefined;
  protected _items: ItemsClient | undefined;
  protected _deliverables: DeliverablesClient | undefined;
  protected _languages: LanguagesClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get media(): MediaClient {
    return (this._media ??= new MediaClient(this._options));
  }

  public get items(): ItemsClient {
    return (this._items ??= new ItemsClient(this._options));
  }

  public get deliverables(): DeliverablesClient {
    return (this._deliverables ??= new DeliverablesClient(this._options));
  }

  public get languages(): LanguagesClient {
    return (this._languages ??= new LanguagesClient(this._options));
  }

  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected submitConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for update.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.updateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for submit.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSubmitConfig(config: Partial<BaseClientOptions>): this {
    this.submitConfig = config;
    return this;
  }

  /**
   * Lists Productions orders in the workspace. Supports filtering by status and date range, with pagination.
   * @param {ElevenLabs.productions.ListOrdersRequest} request
   * @param {OrdersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ListOrdersResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.productions.orders.list()
   */
  list(
    request: ElevenLabs.productions.ListOrdersRequest = {},
    requestOptions?: OrdersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ListOrdersResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.productions.ListOrdersRequest = {},
    requestOptions?: OrdersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ListOrdersResponse>> {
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
      .setPath('/v1/productions/orders')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: listOrdersResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'offset',
        value: request.offset,
      })
      .addQueryParam({
        key: 'status',
        value: request.status,
      })
      .addQueryParam({
        key: 'start_date',
        value: request.startDate?.toISOString(),
      })
      .addQueryParam({
        key: 'end_date',
        value: request.endDate?.toISOString(),
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ListOrdersResponse>(_request);
  }

  /**
   * Creates a new Productions order in the workspace. The order starts in the open state and can be configured with items before submission.
   * @param {ElevenLabs.CreateOrderRequest} request
   * @param {OrdersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CreateOrderResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.productions.orders.create({})
   */
  create(
    request?: ElevenLabs.CreateOrderRequest,
    requestOptions?: OrdersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CreateOrderResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request?: ElevenLabs.CreateOrderRequest,
    requestOptions?: OrdersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CreateOrderResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.createConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'xi-api-key': resolvedConfig.apiKey ?? process.env?.['ELEVENLABS_API_KEY'],
      ...resolvedConfig.headers,
    });
    const _request = await (async () => {
      let _requestBuilder = new RequestBuilder()
        .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
        .setBaseUrl(resolvedBaseUrl)
        .setMethod('POST')
        .setPath('/v1/productions/orders')
        .setRequestSchema(createOrderRequestRequest)
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: createOrderResponse,
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([422]);
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.CreateOrderResponse>(_request);
  }

  /**
 * Retrieves full details for a Productions order.
Quote and pricing information may not be available immediately; if you wish to see the quote before submission, you may need to poll the order details until it is ready.
 * @param {ElevenLabs.OrderId} orderId - The ID of the order.
 * @param {OrdersClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<ElevenLabs.OrderResponse>} - Successful Response
 *
 * @throws {@link ElevenLabs.UnprocessableEntityError}
 * @throws {@link errors.ElevenLabsError}
 * @throws {@link errors.ElevenLabsTimeoutError}
 *
 * @example
 *     await client.productions.orders.get("orderId")
 */
  get(
    orderId: ElevenLabs.OrderId,
    requestOptions?: OrdersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.OrderResponse> {
    return HttpResponsePromise.fromPromise(this.__get(orderId, requestOptions));
  }
  private async __get(
    orderId: ElevenLabs.OrderId,
    requestOptions?: OrdersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.OrderResponse>> {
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
      .setPath('/v1/productions/orders/{order_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: orderResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'order_id',
        value: orderId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.OrderResponse>(_request);
  }

  /**
   * Updates an open order.
   * @param {ElevenLabs.OrderId} orderId - The ID of the order.
   * @param {ElevenLabs.productions.BodyUpdateOrderV1ProductionsOrdersOrderIdPatch} request
   * @param {OrdersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.UpdateOrderResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.productions.orders.update("orderId", {
   *         request: {
   *             name: "name"
   *         }
   *     })
   */
  update(
    orderId: ElevenLabs.OrderId,
    request: ElevenLabs.productions.BodyUpdateOrderV1ProductionsOrdersOrderIdPatch,
    requestOptions?: OrdersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.UpdateOrderResponse> {
    return HttpResponsePromise.fromPromise(this.__update(orderId, request, requestOptions));
  }
  private async __update(
    orderId: ElevenLabs.OrderId,
    request: ElevenLabs.productions.BodyUpdateOrderV1ProductionsOrdersOrderIdPatch,
    requestOptions?: OrdersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.UpdateOrderResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.updateConfig, requestOptions);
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
      .setMethod('PATCH')
      .setPath('/v1/productions/orders/{order_id}')
      .setRequestSchema(bodyUpdateOrderV1ProductionsOrdersOrderIdPatchRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: updateOrderResponse,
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
    return this.client.callWithRawResponse<ElevenLabs.UpdateOrderResponse>(_request);
  }

  /**
 * Submits an open order for processing. The order must have at least one item. Once submitted, items can no longer be modified.
Upon submission, the workspace will be charged for the order. The quote is based on information extracted from the uploaded media, such as its duration. The quote may not be available immediately; if you wish to see the quote before submission, you may need to poll the order details until the quote is ready.
 * @param {ElevenLabs.OrderId} orderId - The ID of the order.
 * @param {OrdersClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<ElevenLabs.SubmitOrderResponse>} - Successful Response
 *
 * @throws {@link ElevenLabs.UnprocessableEntityError}
 * @throws {@link errors.ElevenLabsError}
 * @throws {@link errors.ElevenLabsTimeoutError}
 *
 * @example
 *     await client.productions.orders.submit("orderId")
 */
  submit(
    orderId: ElevenLabs.OrderId,
    requestOptions?: OrdersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.SubmitOrderResponse> {
    return HttpResponsePromise.fromPromise(this.__submit(orderId, requestOptions));
  }
  private async __submit(
    orderId: ElevenLabs.OrderId,
    requestOptions?: OrdersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.SubmitOrderResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.submitConfig, requestOptions);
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
      .setPath('/v1/productions/orders/{order_id}/submit')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: submitOrderResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'order_id',
        value: orderId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.SubmitOrderResponse>(_request);
  }
}
