import * as core from '../../../../core';
import type * as ElevenLabs from '../../..';
import { BaseService } from '../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../http/types';
import { RequestBuilder } from '../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../http/serialization/base-serializer';
import { ElevenLabsError } from '../../../../http/errors/throwable-error';
import { HttpResponsePromise, WithRawResponse } from '../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { ElevenLabsEnvironment } from '../../../../http/environment';
import { User, user } from '../../../types/User';
import { HttpValidationError } from '../../../types/HttpValidationError';
import { GetUserRequest } from './requests';
import { SubscriptionClient } from '../resources/subscription/client/Client';

export declare namespace UserClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for User operations.
 * Provides methods to interact with User-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class UserClient extends BaseService {
  protected _subscription: SubscriptionClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get subscription(): SubscriptionClient {
    return (this._subscription ??= new SubscriptionClient(this._options));
  }

  protected getConfig?: Partial<BaseClientOptions>;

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
   * Gets information about the user
   * @param {ElevenLabs.GetUserRequest} request
   * @param {UserClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.User>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.user.get()
   */
  get(
    request: ElevenLabs.GetUserRequest = {},
    requestOptions?: UserClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.User> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: ElevenLabs.GetUserRequest = {},
    requestOptions?: UserClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.User>> {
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
      .setPath('/v1/user')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: user,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'include_picture',
        value: request.includePicture,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.User>(_request);
  }
}
