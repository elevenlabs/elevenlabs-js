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
  FindAgentsUserByIdentityRequestModel,
  findAgentsUserByIdentityRequestModelRequest,
} from '../types/FindAgentsUserByIdentityRequestModel';
import {
  FindAgentsUserByIdentityResponseModel,
  findAgentsUserByIdentityResponseModel,
} from '../../../../../types/FindAgentsUserByIdentityResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';

export declare namespace AgentsUsersClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for AgentsUsers operations.
 * Provides methods to interact with AgentsUsers-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AgentsUsersClient extends BaseService {
  protected findByIdentityConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for findByIdentity.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setFindByIdentityConfig(config: Partial<BaseClientOptions>): this {
    this.findByIdentityConfig = config;
    return this;
  }

  /**
   * The end user an active identity belongs to in the caller's workspace, e.g. the `user_id` your conversation initiation data sent for them. Use the returned `user_id` with Erase User Memory or Export User Memory. Never creates a user or identity.
   * @param {ElevenLabs.agents.FindAgentsUserByIdentityRequestModel} request
   * @param {AgentsUsersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.FindAgentsUserByIdentityResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.agentsUsers.findByIdentity({
   *         value: "value"
   *     })
   */
  findByIdentity(
    request: ElevenLabs.agents.FindAgentsUserByIdentityRequestModel,
    requestOptions?: AgentsUsersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.FindAgentsUserByIdentityResponseModel> {
    return HttpResponsePromise.fromPromise(this.__findByIdentity(request, requestOptions));
  }
  private async __findByIdentity(
    request: ElevenLabs.agents.FindAgentsUserByIdentityRequestModel,
    requestOptions?: AgentsUsersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.FindAgentsUserByIdentityResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.findByIdentityConfig, requestOptions);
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
      .setPath('/v1/convai/users/find-by-identity')
      .setRequestSchema(findAgentsUserByIdentityRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: findAgentsUserByIdentityResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.FindAgentsUserByIdentityResponseModel>(
      _request,
    );
  }
}
