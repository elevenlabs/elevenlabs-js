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
  GetConversationUsersPageResponseModel,
  getConversationUsersPageResponseModel,
} from '../../../../../types/GetConversationUsersPageResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListUsersRequest } from './requests';

export declare namespace UsersClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Users operations.
 * Provides methods to interact with Users-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class UsersClient extends BaseService {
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
   * Get distinct users from conversations with pagination.
   * @param {ElevenLabs.agents.ListUsersRequest} request
   * @param {UsersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetConversationUsersPageResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.users.list()
   */
  list(
    request: ElevenLabs.agents.ListUsersRequest = {},
    requestOptions?: UsersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetConversationUsersPageResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.agents.ListUsersRequest = {},
    requestOptions?: UsersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetConversationUsersPageResponseModel>> {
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
      .setPath('/v1/convai/users')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getConversationUsersPageResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'agent_id',
        value: request.agentId,
      })
      .addQueryParam({
        key: 'branch_id',
        value: request.branchId,
      })
      .addQueryParam({
        key: 'call_start_before_unix',
        value: request.callStartBeforeUnix,
      })
      .addQueryParam({
        key: 'call_start_after_unix',
        value: request.callStartAfterUnix,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'sort_by',
        value: request.sortBy,
      })
      .addQueryParam({
        key: 'sort_direction',
        value: request.sortDirection,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetConversationUsersPageResponseModel>(
      _request,
    );
  }
}
