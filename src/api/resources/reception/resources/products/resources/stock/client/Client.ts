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
import { receptionUpdateProductStockRequestRequest } from '../types/ReceptionUpdateProductStockRequest';
import { ReceptionProduct, receptionProduct } from '../../../../../../../types/ReceptionProduct';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { ReceptionAdjustProductStockRequest, ReceptionUpdateProductStockRequest } from './requests';
import { receptionAdjustProductStockRequestRequest } from '../types/ReceptionAdjustProductStockRequest';

export declare namespace StockClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Stock operations.
 * Provides methods to interact with Stock-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class StockClient extends BaseService {
  protected setConfig_1?: Partial<BaseClientOptions>;

  protected adjustConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for set.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSetConfig(config: Partial<BaseClientOptions>): this {
    this.setConfig_1 = config;
    return this;
  }

  /**
   * Sets method-level configuration for adjust.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAdjustConfig(config: Partial<BaseClientOptions>): this {
    this.adjustConfig = config;
    return this;
  }

  /**
   * Set the on-hand quantity of a counted product at one location. Rejected with a 409 if it changed since `expected_on_hand` was read.
   * @param {string} productId - ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.
   * @param {ElevenLabs.reception.products.ReceptionUpdateProductStockRequest} request
   * @param {StockClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionProduct>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.products.stock.set("product_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId",
   *         locationId: "location_4801jx8k3m5n7p9q2r4s6t8v0w2y",
   *         onHand: 24,
   *         expectedOnHand: 25
   *     })
   */
  set(
    productId: string,
    request: ElevenLabs.reception.products.ReceptionUpdateProductStockRequest,
    requestOptions?: StockClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionProduct> {
    return HttpResponsePromise.fromPromise(this.__set(productId, request, requestOptions));
  }
  private async __set(
    productId: string,
    request: ElevenLabs.reception.products.ReceptionUpdateProductStockRequest,
    requestOptions?: StockClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionProduct>> {
    const resolvedConfig = this.getResolvedConfig(this.setConfig_1, requestOptions);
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
      .setPath('/v1/reception/products/{product_id}/stock')
      .setRequestSchema(receptionUpdateProductStockRequestRequest)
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
        locationId: request.locationId,
        onHand: request.onHand,
        expectedOnHand: request.expectedOnHand,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionProduct>(_request);
  }

  /**
   * Add to or subtract from the on-hand quantity of a counted product at one location, without overwriting orders taken at the same time.
   * @param {string} productId - ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.
   * @param {ElevenLabs.reception.products.ReceptionAdjustProductStockRequest} request
   * @param {StockClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionProduct>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.products.stock.adjust("product_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId",
   *         locationId: "location_4801jx8k3m5n7p9q2r4s6t8v0w2y",
   *         delta: -2
   *     })
   */
  adjust(
    productId: string,
    request: ElevenLabs.reception.products.ReceptionAdjustProductStockRequest,
    requestOptions?: StockClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionProduct> {
    return HttpResponsePromise.fromPromise(this.__adjust(productId, request, requestOptions));
  }
  private async __adjust(
    productId: string,
    request: ElevenLabs.reception.products.ReceptionAdjustProductStockRequest,
    requestOptions?: StockClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionProduct>> {
    const resolvedConfig = this.getResolvedConfig(this.adjustConfig, requestOptions);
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
      .setPath('/v1/reception/products/{product_id}/stock/adjust')
      .setRequestSchema(receptionAdjustProductStockRequestRequest)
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
      .addBody({ locationId: request.locationId, delta: request.delta })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionProduct>(_request);
  }
}
