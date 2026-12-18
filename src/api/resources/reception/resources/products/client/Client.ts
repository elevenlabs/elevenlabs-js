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
import { ReceptionProduct, receptionProduct } from '../../../../../types/ReceptionProduct';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  DeleteProductsRequest,
  GetProductsRequest,
  ListProductsRequest,
  ReceptionCreateProductRequest,
  ReceptionUpdateProductRequestPatch,
} from './requests';
import { receptionCreateProductRequestRequest } from '../types/ReceptionCreateProductRequest';
import { receptionUpdateProductRequestPatchRequest } from '../types/ReceptionUpdateProductRequestPatch';
import { StockClient } from '../resources/stock/client/Client';

export declare namespace ProductsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Products operations.
 * Provides methods to interact with Products-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ProductsClient extends BaseService {
  protected _stock: StockClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get stock(): StockClient {
    return (this._stock ??= new StockClient(this._options));
  }

  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * List the workspace's products, optionally filtered by group or active state.
   * @param {ElevenLabs.reception.ListProductsRequest} request
   * @param {ProductsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionProduct[]>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.products.list({
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  list(
    request: ElevenLabs.reception.ListProductsRequest,
    requestOptions?: ProductsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionProduct[]> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.reception.ListProductsRequest,
    requestOptions?: ProductsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionProduct[]>> {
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
      .setPath('/v1/reception/products')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.list(receptionProduct),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'group',
        value: request.group,
      })
      .addQueryParam({
        key: 'is_active',
        value: request.isActive,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionProduct[]>(_request);
  }

  /**
   * Create a product the receptionist can quote and take orders for. A product created with `track_quantity` starts with nothing on hand; add stock with the stock endpoints.
   * @param {ElevenLabs.reception.ReceptionCreateProductRequest} request
   * @param {ProductsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionProduct>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.products.create({
   *         xiWorkspaceId: "xiWorkspaceId",
   *         name: "name"
   *     })
   */
  create(
    request: ElevenLabs.reception.ReceptionCreateProductRequest,
    requestOptions?: ProductsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionProduct> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.reception.ReceptionCreateProductRequest,
    requestOptions?: ProductsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionProduct>> {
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
      .setPath('/v1/reception/products')
      .setRequestSchema(receptionCreateProductRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionProduct,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        pricingMode: request.pricingMode,
        intakeQuestions: request.intakeQuestions,
        groups: request.groups,
        ungroupedRank: request.ungroupedRank,
        name: request.name,
        description: request.description,
        price: request.price,
        isActive: request.isActive,
        orderable: request.orderable,
        allowedFulfillmentTypes: request.allowedFulfillmentTypes,
        locationIds: request.locationIds,
        trackQuantity: request.trackQuantity,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionProduct>(_request);
  }

  /**
   * Get a product by ID.
   * @param {string} productId - ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.
   * @param {ElevenLabs.reception.GetProductsRequest} request
   * @param {ProductsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionProduct>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.products.get("product_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  get(
    productId: string,
    request: ElevenLabs.reception.GetProductsRequest,
    requestOptions?: ProductsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionProduct> {
    return HttpResponsePromise.fromPromise(this.__get(productId, request, requestOptions));
  }
  private async __get(
    productId: string,
    request: ElevenLabs.reception.GetProductsRequest,
    requestOptions?: ProductsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionProduct>> {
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
      .setPath('/v1/reception/products/{product_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionProduct,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'product_id',
        value: productId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionProduct>(_request);
  }

  /**
   * Update a product's catalog fields. Only the fields sent are changed. On-hand quantities are not part of this call; use the stock endpoints.
   * @param {string} productId - ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.
   * @param {ElevenLabs.reception.ReceptionUpdateProductRequestPatch} request
   * @param {ProductsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionProduct>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.products.update("product_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  update(
    productId: string,
    request: ElevenLabs.reception.ReceptionUpdateProductRequestPatch,
    requestOptions?: ProductsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionProduct> {
    return HttpResponsePromise.fromPromise(this.__update(productId, request, requestOptions));
  }
  private async __update(
    productId: string,
    request: ElevenLabs.reception.ReceptionUpdateProductRequestPatch,
    requestOptions?: ProductsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionProduct>> {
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
      .setMethod('PUT')
      .setPath('/v1/reception/products/{product_id}')
      .setRequestSchema(receptionUpdateProductRequestPatchRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionProduct,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'product_id',
        value: productId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        pricingMode: request.pricingMode,
        intakeQuestions: request.intakeQuestions,
        groups: request.groups,
        ungroupedRank: request.ungroupedRank,
        name: request.name,
        description: request.description,
        price: request.price,
        isActive: request.isActive,
        orderable: request.orderable,
        allowedFulfillmentTypes: request.allowedFulfillmentTypes,
        locationIds: request.locationIds,
        trackQuantity: request.trackQuantity,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionProduct>(_request);
  }

  /**
   * Delete a product.
   * @param {string} productId - ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.
   * @param {ElevenLabs.reception.DeleteProductsRequest} request
   * @param {ProductsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, string>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.products.delete("product_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  delete(
    productId: string,
    request: ElevenLabs.reception.DeleteProductsRequest,
    requestOptions?: ProductsClient.RequestOptions,
  ): HttpResponsePromise<Record<string, string>> {
    return HttpResponsePromise.fromPromise(this.__delete(productId, request, requestOptions));
  }
  private async __delete(
    productId: string,
    request: ElevenLabs.reception.DeleteProductsRequest,
    requestOptions?: ProductsClient.RequestOptions,
  ): Promise<WithRawResponse<Record<string, string>>> {
    const resolvedConfig = this.getResolvedConfig(this.deleteConfig, requestOptions);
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
      .setPath('/v1/reception/products/{product_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), core.serialization.string()),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'product_id',
        value: productId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<Record<string, string>>(_request);
  }
}
