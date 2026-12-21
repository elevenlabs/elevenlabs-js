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
  SingleUseTokenResponseModel,
  singleUseTokenResponseModel,
} from '../../../../../types/SingleUseTokenResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { SingleUseTokenType } from '../../../../../types/SingleUseTokenType';
import { CreateSingleUseRequest } from './requests';

export declare namespace SingleUseClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for SingleUse operations.
 * Provides methods to interact with SingleUse-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SingleUseClient extends BaseService {
  protected createConfig?: Partial<BaseClientOptions>;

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
   * Generate a time limited single-use token with embedded authentication for frontend clients.
   * @param {ElevenLabs.SingleUseTokenType} tokenType -
   * @param {ElevenLabs.tokens.CreateSingleUseRequest} request
   * @param {SingleUseClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.SingleUseTokenResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.tokens.singleUse.create("realtime_scribe")
   */
  create(
    tokenType: ElevenLabs.SingleUseTokenType,
    request: ElevenLabs.tokens.CreateSingleUseRequest = {},
    requestOptions?: SingleUseClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.SingleUseTokenResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(tokenType, request, requestOptions));
  }
  private async __create(
    tokenType: ElevenLabs.SingleUseTokenType,
    request: ElevenLabs.tokens.CreateSingleUseRequest = {},
    requestOptions?: SingleUseClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.SingleUseTokenResponseModel>> {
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
      .setPath('/v1/single-use-token/{token_type}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: singleUseTokenResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'token_type',
        value: tokenType,
      })
      .addQueryParam({
        key: 'max_session_duration_seconds',
        value: request.maxSessionDurationSeconds,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.SingleUseTokenResponseModel>(_request);
  }
}
