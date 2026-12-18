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
import { LanguagesResponse, languagesResponse } from '../../../../../../../types/LanguagesResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { OrderItemKind } from '../../../../../../../types/OrderItemKind';

export declare namespace LanguagesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Languages operations.
 * Provides methods to interact with Languages-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class LanguagesClient extends BaseService {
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
   * Returns the available languages for a given order item kind.
   * @param {ElevenLabs.OrderItemKind} orderItemKind - The kind of order item.
   * @param {LanguagesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.LanguagesResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.productions.orders.languages.list("dub")
   */
  list(
    orderItemKind: ElevenLabs.OrderItemKind,
    requestOptions?: LanguagesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.LanguagesResponse> {
    return HttpResponsePromise.fromPromise(this.__list(orderItemKind, requestOptions));
  }
  private async __list(
    orderItemKind: ElevenLabs.OrderItemKind,
    requestOptions?: LanguagesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.LanguagesResponse>> {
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
      .setPath('/v1/productions/orders/languages/{order_item_kind}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: languagesResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'order_item_kind',
        value: orderItemKind,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.LanguagesResponse>(_request);
  }
}
