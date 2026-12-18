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
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { DisableApiKeysRequest } from './requests';

export declare namespace ApiKeysClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for ApiKeys operations.
 * Provides methods to interact with ApiKeys-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ApiKeysClient extends BaseService {
  protected disableConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for disable.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDisableConfig(config: Partial<BaseClientOptions>): this {
    this.disableConfig = config;
    return this;
  }

  /**
   * Disable the API key used to authenticate this request. Requires the query parameter `api_key_name=self` as an explicit confirmation.
   * @param {ElevenLabs.workspaces.DisableApiKeysRequest} request
   * @param {ApiKeysClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspaces.apiKeys.disable({
   *         apiKeyName: "self"
   *     })
   */
  disable(
    request: ElevenLabs.workspaces.DisableApiKeysRequest,
    requestOptions?: ApiKeysClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__disable(request, requestOptions));
  }
  private async __disable(
    request: ElevenLabs.workspaces.DisableApiKeysRequest,
    requestOptions?: ApiKeysClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
    const resolvedConfig = this.getResolvedConfig(this.disableConfig, requestOptions);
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
      .setPath('/v1/workspaces/api-keys/disable')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'api_key_name',
        value: request.apiKeyName,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }
}
