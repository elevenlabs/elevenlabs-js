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
  PaginatedResultTicketRequesterResponse,
  paginatedResultTicketRequesterResponse,
} from '../../../../../types/PaginatedResultTicketRequesterResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListRequestersRequest } from './requests';
import {
  SyncSlackRequestersRequest,
  syncSlackRequestersRequestRequest,
} from '../types/SyncSlackRequestersRequest';
import {
  SyncSlackRequestersResponse,
  syncSlackRequestersResponse,
} from '../../../../../types/SyncSlackRequestersResponse';

export declare namespace RequestersClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Requesters operations.
 * Provides methods to interact with Requesters-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class RequestersClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected syncSlackConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for syncSlack.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSyncSlackConfig(config: Partial<BaseClientOptions>): this {
    this.syncSlackConfig = config;
    return this;
  }

  /**
   * List active Agents Users for the workspace as support requesters. Requires support read permission.
   * @param {ElevenLabs.customerSupport.ListRequestersRequest} request
   * @param {RequestersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.PaginatedResultTicketRequesterResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.customerSupport.requesters.list()
   */
  list(
    request: ElevenLabs.customerSupport.ListRequestersRequest = {},
    requestOptions?: RequestersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.PaginatedResultTicketRequesterResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.customerSupport.ListRequestersRequest = {},
    requestOptions?: RequestersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.PaginatedResultTicketRequesterResponse>> {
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
      .setPath('/v1/support/requesters')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: paginatedResultTicketRequesterResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'ids',
        value: request.ids,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.PaginatedResultTicketRequesterResponse>(
      _request,
    );
  }

  /**
   * Import the members of a connected Slack workspace as support requesters. Requires support write permission.
   * @param {ElevenLabs.customerSupport.SyncSlackRequestersRequest} request
   * @param {RequestersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.SyncSlackRequestersResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.customerSupport.requesters.syncSlack({
   *         integrationConnectionId: "integrationConnectionId"
   *     })
   */
  syncSlack(
    request: ElevenLabs.customerSupport.SyncSlackRequestersRequest,
    requestOptions?: RequestersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.SyncSlackRequestersResponse> {
    return HttpResponsePromise.fromPromise(this.__syncSlack(request, requestOptions));
  }
  private async __syncSlack(
    request: ElevenLabs.customerSupport.SyncSlackRequestersRequest,
    requestOptions?: RequestersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.SyncSlackRequestersResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.syncSlackConfig, requestOptions);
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
      .setPath('/v1/support/requesters/sync/slack')
      .setRequestSchema(syncSlackRequestersRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: syncSlackRequestersResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.SyncSlackRequestersResponse>(_request);
  }
}
