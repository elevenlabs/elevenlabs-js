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
  GetWhatsAppAccountResponse,
  getWhatsAppAccountResponse,
} from '../../../../../types/GetWhatsAppAccountResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  UpdateWhatsAppAccountRequest,
  updateWhatsAppAccountRequestRequest,
} from '../types/UpdateWhatsAppAccountRequest';
import {
  ListWhatsAppAccountsResponse,
  listWhatsAppAccountsResponse,
} from '../../../../../types/ListWhatsAppAccountsResponse';
import { ListWhatsappAccountsRequest } from './requests';

export declare namespace WhatsappAccountsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for WhatsappAccounts operations.
 * Provides methods to interact with WhatsappAccounts-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class WhatsappAccountsClient extends BaseService {
  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected listConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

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
   * Get a WhatsApp account
   * @param {string} phoneNumberId -
   * @param {WhatsappAccountsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetWhatsAppAccountResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.whatsappAccounts.get("phoneNumberId")
   */
  get(
    phoneNumberId: string,
    requestOptions?: WhatsappAccountsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetWhatsAppAccountResponse> {
    return HttpResponsePromise.fromPromise(this.__get(phoneNumberId, requestOptions));
  }
  private async __get(
    phoneNumberId: string,
    requestOptions?: WhatsappAccountsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetWhatsAppAccountResponse>> {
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
      .setPath('/v1/convai/whatsapp-accounts/{phone_number_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getWhatsAppAccountResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'phone_number_id',
        value: phoneNumberId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetWhatsAppAccountResponse>(_request);
  }

  /**
   * Update a WhatsApp account
   * @param {string} phoneNumberId -
   * @param {ElevenLabs.agents.UpdateWhatsAppAccountRequest} request
   * @param {WhatsappAccountsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.whatsappAccounts.update("phoneNumberId", {})
   */
  update(
    phoneNumberId: string,
    request: ElevenLabs.agents.UpdateWhatsAppAccountRequest = {},
    requestOptions?: WhatsappAccountsClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__update(phoneNumberId, request, requestOptions));
  }
  private async __update(
    phoneNumberId: string,
    request: ElevenLabs.agents.UpdateWhatsAppAccountRequest = {},
    requestOptions?: WhatsappAccountsClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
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
      .setPath('/v1/convai/whatsapp-accounts/{phone_number_id}')
      .setRequestSchema(updateWhatsAppAccountRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'phone_number_id',
        value: phoneNumberId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }

  /**
   * Delete a WhatsApp account
   * @param {string} phoneNumberId -
   * @param {WhatsappAccountsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.whatsappAccounts.delete("phoneNumberId")
   */
  delete(
    phoneNumberId: string,
    requestOptions?: WhatsappAccountsClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__delete(phoneNumberId, requestOptions));
  }
  private async __delete(
    phoneNumberId: string,
    requestOptions?: WhatsappAccountsClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
    const resolvedConfig = this.getResolvedConfig(this.deleteConfig, requestOptions);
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
      .setMethod('DELETE')
      .setPath('/v1/convai/whatsapp-accounts/{phone_number_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'phone_number_id',
        value: phoneNumberId,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }

  /**
   * List all WhatsApp accounts
   * @param {ElevenLabs.agents.ListWhatsappAccountsRequest} request
   * @param {WhatsappAccountsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ListWhatsAppAccountsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.whatsappAccounts.list()
   */
  list(
    request: ElevenLabs.agents.ListWhatsappAccountsRequest = {},
    requestOptions?: WhatsappAccountsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ListWhatsAppAccountsResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.agents.ListWhatsappAccountsRequest = {},
    requestOptions?: WhatsappAccountsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ListWhatsAppAccountsResponse>> {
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
      .setPath('/v1/convai/whatsapp-accounts')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: listWhatsAppAccountsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'agent_id',
        value: request.agentId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ListWhatsAppAccountsResponse>(_request);
  }
}
