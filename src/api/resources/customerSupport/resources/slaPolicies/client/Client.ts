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
  PaginatedResultTicketSlaPolicyResponse,
  paginatedResultTicketSlaPolicyResponse,
} from '../../../../../types/PaginatedResultTicketSlaPolicyResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListSlaPoliciesRequest } from './requests';
import {
  CreateTicketSlaPolicyRequest,
  createTicketSlaPolicyRequestRequest,
} from '../types/CreateTicketSlaPolicyRequest';
import {
  TicketSlaPolicyResponse,
  ticketSlaPolicyResponse,
} from '../../../../../types/TicketSlaPolicyResponse';
import {
  UpdateTicketSlaPolicyRequest,
  updateTicketSlaPolicyRequestRequest,
} from '../types/UpdateTicketSlaPolicyRequest';

export declare namespace SlaPoliciesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for SlaPolicies operations.
 * Provides methods to interact with SlaPolicies-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SlaPoliciesClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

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
   * List ticket SLA policies for the workspace, newest first.
   * @param {ElevenLabs.customerSupport.ListSlaPoliciesRequest} request
   * @param {SlaPoliciesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.PaginatedResultTicketSlaPolicyResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.customerSupport.slaPolicies.list()
   */
  list(
    request: ElevenLabs.customerSupport.ListSlaPoliciesRequest = {},
    requestOptions?: SlaPoliciesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.PaginatedResultTicketSlaPolicyResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.customerSupport.ListSlaPoliciesRequest = {},
    requestOptions?: SlaPoliciesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.PaginatedResultTicketSlaPolicyResponse>> {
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
      .setPath('/v1/support/sla-policies')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: paginatedResultTicketSlaPolicyResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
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
    return this.client.callWithRawResponse<ElevenLabs.PaginatedResultTicketSlaPolicyResponse>(
      _request,
    );
  }

  /**
   * Create a ticket SLA policy for the workspace. Requires support write permission.
   * @param {ElevenLabs.customerSupport.CreateTicketSlaPolicyRequest} request
   * @param {SlaPoliciesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.TicketSlaPolicyResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.customerSupport.slaPolicies.create({
   *         name: "name",
   *         targets: [{
   *             metric: "first_response",
   *             durationSecs: 1
   *         }]
   *     })
   */
  create(
    request: ElevenLabs.customerSupport.CreateTicketSlaPolicyRequest,
    requestOptions?: SlaPoliciesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.TicketSlaPolicyResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.customerSupport.CreateTicketSlaPolicyRequest,
    requestOptions?: SlaPoliciesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.TicketSlaPolicyResponse>> {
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
      .setPath('/v1/support/sla-policies')
      .setRequestSchema(createTicketSlaPolicyRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: ticketSlaPolicyResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.TicketSlaPolicyResponse>(_request);
  }

  /**
   * Get a ticket SLA policy for the workspace.
   * @param {string} policyId -
   * @param {SlaPoliciesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.TicketSlaPolicyResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.customerSupport.slaPolicies.get("policyId")
   */
  get(
    policyId: string,
    requestOptions?: SlaPoliciesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.TicketSlaPolicyResponse> {
    return HttpResponsePromise.fromPromise(this.__get(policyId, requestOptions));
  }
  private async __get(
    policyId: string,
    requestOptions?: SlaPoliciesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.TicketSlaPolicyResponse>> {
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
      .setPath('/v1/support/sla-policies/{policy_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: ticketSlaPolicyResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'policy_id',
        value: policyId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.TicketSlaPolicyResponse>(_request);
  }

  /**
   * Update a ticket SLA policy, including archiving or restoring it. Requires support write permission.
   * @param {string} policyId -
   * @param {ElevenLabs.customerSupport.UpdateTicketSlaPolicyRequest} request
   * @param {SlaPoliciesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.TicketSlaPolicyResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.customerSupport.slaPolicies.update("policyId", {})
   */
  update(
    policyId: string,
    request: ElevenLabs.customerSupport.UpdateTicketSlaPolicyRequest = {},
    requestOptions?: SlaPoliciesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.TicketSlaPolicyResponse> {
    return HttpResponsePromise.fromPromise(this.__update(policyId, request, requestOptions));
  }
  private async __update(
    policyId: string,
    request: ElevenLabs.customerSupport.UpdateTicketSlaPolicyRequest = {},
    requestOptions?: SlaPoliciesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.TicketSlaPolicyResponse>> {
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
      .setPath('/v1/support/sla-policies/{policy_id}')
      .setRequestSchema(updateTicketSlaPolicyRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: ticketSlaPolicyResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'policy_id',
        value: policyId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.TicketSlaPolicyResponse>(_request);
  }
}
