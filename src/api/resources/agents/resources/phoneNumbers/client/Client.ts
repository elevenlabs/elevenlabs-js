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
  ListPhoneNumbersResponseItem,
  listPhoneNumbersResponseItem,
} from '../types/ListPhoneNumbersResponseItem';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  GetSipMessagesPhoneNumbersRequest,
  ListPhoneNumbersRequest,
  ListV2PhoneNumbersRequest,
} from './requests';
import {
  CreatePhoneNumbersRequestBody,
  createPhoneNumbersRequestBodyRequest,
} from '../types/CreatePhoneNumbersRequestBody';
import {
  CreatePhoneNumberResponseModel,
  createPhoneNumberResponseModel,
} from '../../../../../types/CreatePhoneNumberResponseModel';
import { GetPhoneNumbersResponse, getPhoneNumbersResponse } from '../types/GetPhoneNumbersResponse';
import {
  UpdatePhoneNumberRequest,
  updatePhoneNumberRequestRequest,
} from '../types/UpdatePhoneNumberRequest';
import {
  UpdatePhoneNumbersResponse,
  updatePhoneNumbersResponse,
} from '../types/UpdatePhoneNumbersResponse';
import {
  GetPhoneNumbersPageResponseModel,
  getPhoneNumbersPageResponseModel,
} from '../../../../../types/GetPhoneNumbersPageResponseModel';
import {
  GetSipLogMessagesResponse,
  getSipLogMessagesResponse,
} from '../../../../../types/GetSipLogMessagesResponse';

export declare namespace PhoneNumbersClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for PhoneNumbers operations.
 * Provides methods to interact with PhoneNumbers-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class PhoneNumbersClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected listV2Config?: Partial<BaseClientOptions>;

  protected getSipMessagesConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for listV2.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListV2Config(config: Partial<BaseClientOptions>): this {
    this.listV2Config = config;
    return this;
  }

  /**
   * Sets method-level configuration for getSipMessages.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetSipMessagesConfig(config: Partial<BaseClientOptions>): this {
    this.getSipMessagesConfig = config;
    return this;
  }

  /**
   * Retrieve all Phone Numbers
   * @param {ElevenLabs.agents.ListPhoneNumbersRequest} request
   * @param {PhoneNumbersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.agents.ListPhoneNumbersResponseItem[]>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.phoneNumbers.list()
   */
  list(
    request: ElevenLabs.agents.ListPhoneNumbersRequest = {},
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.agents.ListPhoneNumbersResponseItem[]> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.agents.ListPhoneNumbersRequest = {},
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.agents.ListPhoneNumbersResponseItem[]>> {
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
      .setPath('/v1/convai/phone-numbers')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.list(listPhoneNumbersResponseItem),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'provider',
        value: request.provider,
      })
      .addQueryParam({
        key: 'agent_id',
        value: request.agentId,
      })
      .addQueryParam({
        key: 'branch_id',
        value: request.branchId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.agents.ListPhoneNumbersResponseItem[]>(
      _request,
    );
  }

  /**
   * Import Phone Number from provider configuration (Twilio, Exotel, or SIP trunk)
   * @param {ElevenLabs.agents.CreatePhoneNumbersRequestBody} request
   * @param {PhoneNumbersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CreatePhoneNumberResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.phoneNumbers.create({
   *         phoneNumber: "phoneNumber",
   *         label: "label",
   *         sid: "sid",
   *         token: "token"
   *     })
   */
  create(
    request: ElevenLabs.agents.CreatePhoneNumbersRequestBody,
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CreatePhoneNumberResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.agents.CreatePhoneNumbersRequestBody,
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CreatePhoneNumberResponseModel>> {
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
      .setPath('/v1/convai/phone-numbers')
      .setRequestSchema(createPhoneNumbersRequestBodyRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: createPhoneNumberResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CreatePhoneNumberResponseModel>(_request);
  }

  /**
   * Retrieve Phone Number details by ID
   * @param {string} phoneNumberId - The phone number ID. This is returned when a phone number is imported.
   * @param {PhoneNumbersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.agents.GetPhoneNumbersResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.phoneNumbers.get("TeaqRRdTcIfIu2i7BYfT")
   */
  get(
    phoneNumberId: string,
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.agents.GetPhoneNumbersResponse> {
    return HttpResponsePromise.fromPromise(this.__get(phoneNumberId, requestOptions));
  }
  private async __get(
    phoneNumberId: string,
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.agents.GetPhoneNumbersResponse>> {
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
      .setPath('/v1/convai/phone-numbers/{phone_number_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getPhoneNumbersResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'phone_number_id',
        value: phoneNumberId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.agents.GetPhoneNumbersResponse>(_request);
  }

  /**
   * Update assigned agent of a phone number
   * @param {string} phoneNumberId - The phone number ID. This is returned when a phone number is imported.
   * @param {ElevenLabs.agents.UpdatePhoneNumberRequest} request
   * @param {PhoneNumbersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.agents.UpdatePhoneNumbersResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.phoneNumbers.update("TeaqRRdTcIfIu2i7BYfT", {})
   */
  update(
    phoneNumberId: string,
    request: ElevenLabs.agents.UpdatePhoneNumberRequest = {},
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.agents.UpdatePhoneNumbersResponse> {
    return HttpResponsePromise.fromPromise(this.__update(phoneNumberId, request, requestOptions));
  }
  private async __update(
    phoneNumberId: string,
    request: ElevenLabs.agents.UpdatePhoneNumberRequest = {},
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.agents.UpdatePhoneNumbersResponse>> {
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
      .setPath('/v1/convai/phone-numbers/{phone_number_id}')
      .setRequestSchema(updatePhoneNumberRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: updatePhoneNumbersResponse,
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
    return this.client.callWithRawResponse<ElevenLabs.agents.UpdatePhoneNumbersResponse>(_request);
  }

  /**
   * Delete Phone Number by ID
   * @param {string} phoneNumberId - The phone number ID. This is returned when a phone number is imported.
   * @param {PhoneNumbersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.phoneNumbers.delete("TeaqRRdTcIfIu2i7BYfT")
   */
  delete(
    phoneNumberId: string,
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__delete(phoneNumberId, requestOptions));
  }
  private async __delete(
    phoneNumberId: string,
    requestOptions?: PhoneNumbersClient.RequestOptions,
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
      .setPath('/v1/convai/phone-numbers/{phone_number_id}')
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
   * Retrieve a page of Phone Numbers
   * @param {ElevenLabs.agents.ListV2PhoneNumbersRequest} request
   * @param {PhoneNumbersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetPhoneNumbersPageResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.phoneNumbers.listV2()
   */
  listV2(
    request: ElevenLabs.agents.ListV2PhoneNumbersRequest = {},
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetPhoneNumbersPageResponseModel> {
    return HttpResponsePromise.fromPromise(this.__listV2(request, requestOptions));
  }
  private async __listV2(
    request: ElevenLabs.agents.ListV2PhoneNumbersRequest = {},
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetPhoneNumbersPageResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.listV2Config, requestOptions);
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
      .setPath('/v1/convai/v2/phone-numbers')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getPhoneNumbersPageResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'label',
        value: request.label,
      })
      .addQueryParam({
        key: 'phone_number',
        value: request.phoneNumber,
      })
      .addQueryParam({
        key: 'provider',
        value: request.provider,
      })
      .addQueryParam({
        key: 'supports_outbound',
        value: request.supportsOutbound,
      })
      .addQueryParam({
        key: 'agent_id',
        value: request.agentId,
      })
      .addQueryParam({
        key: 'branch_id',
        value: request.branchId,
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
    return this.client.callWithRawResponse<ElevenLabs.GetPhoneNumbersPageResponseModel>(_request);
  }

  /**
   * Get SIP messages for a phone number
   * @param {string} phoneNumberId - The phone number ID. This is returned when a phone number is imported.
   * @param {ElevenLabs.agents.GetSipMessagesPhoneNumbersRequest} request
   * @param {PhoneNumbersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetSipLogMessagesResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.phoneNumbers.getSipMessages("TeaqRRdTcIfIu2i7BYfT")
   */
  getSipMessages(
    phoneNumberId: string,
    request: ElevenLabs.agents.GetSipMessagesPhoneNumbersRequest = {},
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetSipLogMessagesResponse> {
    return HttpResponsePromise.fromPromise(
      this.__getSipMessages(phoneNumberId, request, requestOptions),
    );
  }
  private async __getSipMessages(
    phoneNumberId: string,
    request: ElevenLabs.agents.GetSipMessagesPhoneNumbersRequest = {},
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetSipLogMessagesResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getSipMessagesConfig, requestOptions);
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
      .setPath('/v1/convai/phone-numbers/{phone_number_id}/sip-messages')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getSipLogMessagesResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'phone_number_id',
        value: phoneNumberId,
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
    return this.client.callWithRawResponse<ElevenLabs.GetSipLogMessagesResponse>(_request);
  }
}
