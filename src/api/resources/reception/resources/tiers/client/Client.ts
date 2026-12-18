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
  ResellerTierResponse,
  resellerTierResponse,
} from '../../../../../types/ResellerTierResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';

export declare namespace TiersClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Tiers operations.
 * Provides methods to interact with Tiers-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TiersClient extends BaseService {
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
   * The tiers you can sell, cheapest first. The first is the trial. Retired tiers are left out.
   * @param {TiersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ResellerTierResponse[]>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.tiers.list()
   */
  list(
    requestOptions?: TiersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ResellerTierResponse[]> {
    return HttpResponsePromise.fromPromise(this.__list(requestOptions));
  }
  private async __list(
    requestOptions?: TiersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ResellerTierResponse[]>> {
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
      .setPath('/v1/reception/reseller/tier-ladder')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.list(resellerTierResponse),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ResellerTierResponse[]>(_request);
  }
}
