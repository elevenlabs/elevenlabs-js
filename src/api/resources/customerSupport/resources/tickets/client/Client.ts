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
  PaginatedResultTicketListItemResponse,
  paginatedResultTicketListItemResponse,
} from '../../../../../types/PaginatedResultTicketListItemResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListTicketsRequest } from './requests';
import { CreateTicketRequest, createTicketRequestRequest } from '../types/CreateTicketRequest';
import { GetTicketResponse, getTicketResponse } from '../../../../../types/GetTicketResponse';
import {
  CreateTicketMessageRequest,
  createTicketMessageRequestRequest,
} from '../types/CreateTicketMessageRequest';
import {
  CreateTicketMessageResponse,
  createTicketMessageResponse,
} from '../../../../../types/CreateTicketMessageResponse';
import { UpdateTicketRequest, updateTicketRequestRequest } from '../types/UpdateTicketRequest';

export declare namespace TicketsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Tickets operations.
 * Provides methods to interact with Tickets-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TicketsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected createMessageConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for createMessage.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateMessageConfig(config: Partial<BaseClientOptions>): this {
    this.createMessageConfig = config;
    return this;
  }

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
   * Sets method-level configuration for update.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.updateConfig = config;
    return this;
  }

  /**
   * List tickets
   * @param {ElevenLabs.customerSupport.ListTicketsRequest} request
   * @param {TicketsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.PaginatedResultTicketListItemResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.customerSupport.tickets.list()
   */
  list(
    request: ElevenLabs.customerSupport.ListTicketsRequest = {},
    requestOptions?: TicketsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.PaginatedResultTicketListItemResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.customerSupport.ListTicketsRequest = {},
    requestOptions?: TicketsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.PaginatedResultTicketListItemResponse>> {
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
      .setPath('/v1/support/tickets')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: paginatedResultTicketListItemResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'status',
        value: request.status,
      })
      .addQueryParam({
        key: 'priority',
        value: request.priority,
      })
      .addQueryParam({
        key: 'sla_status',
        value: request.slaStatus,
      })
      .addQueryParam({
        key: 'deadline_status',
        value: request.deadlineStatus,
      })
      .addQueryParam({
        key: 'requester_user_id',
        value: request.requesterUserId,
      })
      .addQueryParam({
        key: 'assignee_id',
        value: request.assigneeId,
      })
      .addQueryParam({
        key: 'tag_ids',
        value: request.tagIds,
      })
      .addQueryParam({
        key: 'unassigned',
        value: request.unassigned,
      })
      .addQueryParam({
        key: 'sort_by',
        value: request.sortBy,
      })
      .addQueryParam({
        key: 'sort_direction',
        value: request.sortDirection,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.PaginatedResultTicketListItemResponse>(
      _request,
    );
  }

  /**
   * Create ticket
   * @param {ElevenLabs.customerSupport.CreateTicketRequest} request
   * @param {TicketsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetTicketResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.customerSupport.tickets.create({
   *         requester: {
   *             value: "value"
   *         },
   *         author: {},
   *         subject: "subject"
   *     })
   */
  create(
    request: ElevenLabs.customerSupport.CreateTicketRequest,
    requestOptions?: TicketsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetTicketResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.customerSupport.CreateTicketRequest,
    requestOptions?: TicketsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetTicketResponse>> {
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
      .setPath('/v1/support/tickets')
      .setRequestSchema(createTicketRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getTicketResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetTicketResponse>(_request);
  }

  /**
   * Create ticket message
   * @param {string} ticketId -
   * @param {ElevenLabs.customerSupport.CreateTicketMessageRequest} request
   * @param {TicketsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CreateTicketMessageResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.customerSupport.tickets.createMessage("ticketId", {
   *         author: {},
   *         body: "body",
   *         visibility: "public"
   *     })
   */
  createMessage(
    ticketId: string,
    request: ElevenLabs.customerSupport.CreateTicketMessageRequest,
    requestOptions?: TicketsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CreateTicketMessageResponse> {
    return HttpResponsePromise.fromPromise(this.__createMessage(ticketId, request, requestOptions));
  }
  private async __createMessage(
    ticketId: string,
    request: ElevenLabs.customerSupport.CreateTicketMessageRequest,
    requestOptions?: TicketsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CreateTicketMessageResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.createMessageConfig, requestOptions);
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
      .setPath('/v1/support/tickets/{ticket_id}/messages')
      .setRequestSchema(createTicketMessageRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: createTicketMessageResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'ticket_id',
        value: ticketId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CreateTicketMessageResponse>(_request);
  }

  /**
   * Get ticket
   * @param {string} ticketId -
   * @param {TicketsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetTicketResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.customerSupport.tickets.get("ticketId")
   */
  get(
    ticketId: string,
    requestOptions?: TicketsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetTicketResponse> {
    return HttpResponsePromise.fromPromise(this.__get(ticketId, requestOptions));
  }
  private async __get(
    ticketId: string,
    requestOptions?: TicketsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetTicketResponse>> {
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
      .setPath('/v1/support/tickets/{ticket_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getTicketResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'ticket_id',
        value: ticketId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetTicketResponse>(_request);
  }

  /**
   * Update ticket
   * @param {string} ticketId -
   * @param {ElevenLabs.customerSupport.UpdateTicketRequest} request
   * @param {TicketsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetTicketResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.customerSupport.tickets.update("ticketId", {})
   */
  update(
    ticketId: string,
    request: ElevenLabs.customerSupport.UpdateTicketRequest = {},
    requestOptions?: TicketsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetTicketResponse> {
    return HttpResponsePromise.fromPromise(this.__update(ticketId, request, requestOptions));
  }
  private async __update(
    ticketId: string,
    request: ElevenLabs.customerSupport.UpdateTicketRequest = {},
    requestOptions?: TicketsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetTicketResponse>> {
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
      .setPath('/v1/support/tickets/{ticket_id}')
      .setRequestSchema(updateTicketRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getTicketResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'ticket_id',
        value: ticketId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetTicketResponse>(_request);
  }
}
