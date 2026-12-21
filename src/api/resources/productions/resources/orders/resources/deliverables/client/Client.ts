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
  OrderDeliverablesResponse,
  orderDeliverablesResponse,
} from '../../../../../../../types/OrderDeliverablesResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { OrderId } from '../../../../../../../types/OrderId';

export declare namespace DeliverablesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Deliverables operations.
 * Provides methods to interact with Deliverables-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class DeliverablesClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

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
   * Retrieves the delivered files for a completed order. Returns an empty list if the order is not yet completed.
   * @param {ElevenLabs.OrderId} orderId - The ID of the order.
   * @param {DeliverablesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.OrderDeliverablesResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.productions.orders.deliverables.list("orderId")
   */
  list(
    orderId: ElevenLabs.OrderId,
    requestOptions?: DeliverablesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.OrderDeliverablesResponse> {
    return HttpResponsePromise.fromPromise(this.__list(orderId, requestOptions));
  }
  private async __list(
    orderId: ElevenLabs.OrderId,
    requestOptions?: DeliverablesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.OrderDeliverablesResponse>> {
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
      .setPath('/v1/productions/orders/{order_id}/deliverables')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: orderDeliverablesResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'order_id',
        value: orderId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.OrderDeliverablesResponse>(_request);
  }
}
