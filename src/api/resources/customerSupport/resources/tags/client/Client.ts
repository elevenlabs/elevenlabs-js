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
  PaginatedResultTicketTagResponse,
  paginatedResultTicketTagResponse,
} from '../../../../../types/PaginatedResultTicketTagResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListTagsRequest } from './requests';
import {
  CreateTicketTagRequest,
  createTicketTagRequestRequest,
} from '../types/CreateTicketTagRequest';
import { TicketTagResponse, ticketTagResponse } from '../../../../../types/TicketTagResponse';
import {
  UpdateTicketTagRequest,
  updateTicketTagRequestRequest,
} from '../types/UpdateTicketTagRequest';

export declare namespace TagsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Tags operations.
 * Provides methods to interact with Tags-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TagsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for create.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateConfig(config: Partial<BaseClientOptions>): this {
    this.createConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for update.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.updateConfig = config;
    return this;
  }

  /**
   * List active ticket tags for the workspace, newest first. Requires support read permission.
   * @param {ElevenLabs.customerSupport.ListTagsRequest} request
   * @param {TagsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.PaginatedResultTicketTagResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.customerSupport.tags.list()
   */
  list(
    request: ElevenLabs.customerSupport.ListTagsRequest = {},
    requestOptions?: TagsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.PaginatedResultTicketTagResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.customerSupport.ListTagsRequest = {},
    requestOptions?: TagsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.PaginatedResultTicketTagResponse>> {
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
      .setPath('/v1/support/tags')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: paginatedResultTicketTagResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'ids',
        value: request.ids,
      })
      .addQueryParam({
        key: 'include_archived',
        value: request.includeArchived,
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
    return this.client.callWithRawResponse<ElevenLabs.PaginatedResultTicketTagResponse>(_request);
  }

  /**
   * Create a ticket tag for the workspace. Requires support write permission.
   * @param {ElevenLabs.customerSupport.CreateTicketTagRequest} request
   * @param {TagsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.TicketTagResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.ConflictError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.customerSupport.tags.create({
   *         name: "name"
   *     })
   */
  create(
    request: ElevenLabs.customerSupport.CreateTicketTagRequest,
    requestOptions?: TagsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.TicketTagResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.customerSupport.CreateTicketTagRequest,
    requestOptions?: TagsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.TicketTagResponse>> {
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
      .setPath('/v1/support/tags')
      .setRequestSchema(createTicketTagRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: ticketTagResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([409, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.TicketTagResponse>(_request);
  }

  /**
   * Update a ticket tag. Requires support write permission.
   * @param {string} tagId -
   * @param {ElevenLabs.customerSupport.UpdateTicketTagRequest} request
   * @param {TagsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.TicketTagResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.ConflictError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.customerSupport.tags.update("tagId", {})
   */
  update(
    tagId: string,
    request: ElevenLabs.customerSupport.UpdateTicketTagRequest = {},
    requestOptions?: TagsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.TicketTagResponse> {
    return HttpResponsePromise.fromPromise(this.__update(tagId, request, requestOptions));
  }
  private async __update(
    tagId: string,
    request: ElevenLabs.customerSupport.UpdateTicketTagRequest = {},
    requestOptions?: TagsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.TicketTagResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.updateConfig, requestOptions);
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
      .setPath('/v1/support/tags/{tag_id}')
      .setRequestSchema(updateTicketTagRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: ticketTagResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([409, 422])
      .addPathParam({
        key: 'tag_id',
        value: tagId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.TicketTagResponse>(_request);
  }
}
