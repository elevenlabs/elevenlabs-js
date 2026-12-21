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
  ResellerInvoicesResponse,
  resellerInvoicesResponse,
} from '../../../../../types/ResellerInvoicesResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListInvoicesBillingRequest } from './requests';
import {
  ResellerInvoiceDetail,
  resellerInvoiceDetail,
} from '../../../../../types/ResellerInvoiceDetail';
import {
  ResellerUpcomingPaymentsResponse,
  resellerUpcomingPaymentsResponse,
} from '../../../../../types/ResellerUpcomingPaymentsResponse';

export declare namespace BillingClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Billing operations.
 * Provides methods to interact with Billing-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class BillingClient extends BaseService {
  protected listInvoicesConfig?: Partial<BaseClientOptions>;

  protected getInvoiceConfig?: Partial<BaseClientOptions>;

  protected listUpcomingPaymentsConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for listInvoices.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListInvoicesConfig(config: Partial<BaseClientOptions>): this {
    this.listInvoicesConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getInvoice.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetInvoiceConfig(config: Partial<BaseClientOptions>): this {
    this.getInvoiceConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for listUpcomingPayments.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListUpcomingPaymentsConfig(config: Partial<BaseClientOptions>): this {
    this.listUpcomingPaymentsConfig = config;
    return this;
  }

  /**
   * List the invoices charged to the reseller's card, newest first, one per workspace invoice
   * @param {ElevenLabs.reception.ListInvoicesBillingRequest} request
   * @param {BillingClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ResellerInvoicesResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.billing.listInvoices()
   */
  listInvoices(
    request: ElevenLabs.reception.ListInvoicesBillingRequest = {},
    requestOptions?: BillingClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ResellerInvoicesResponse> {
    return HttpResponsePromise.fromPromise(this.__listInvoices(request, requestOptions));
  }
  private async __listInvoices(
    request: ElevenLabs.reception.ListInvoicesBillingRequest = {},
    requestOptions?: BillingClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ResellerInvoicesResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.listInvoicesConfig, requestOptions);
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
      .setPath('/v1/reception/reseller/billing/invoices')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: resellerInvoicesResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ResellerInvoicesResponse>(_request);
  }

  /**
   * Get one invoice charged to the reseller's card, broken down into the workspace invoice's lines
   * @param {string} invoiceId - ID of the invoice. List them with `GET /v1/reception/reseller/billing/invoices`.
   * @param {BillingClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ResellerInvoiceDetail>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.billing.getInvoice("in_1QzX8vLkdIwHu7ix3Bv0Wy2d")
   */
  getInvoice(
    invoiceId: string,
    requestOptions?: BillingClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ResellerInvoiceDetail> {
    return HttpResponsePromise.fromPromise(this.__getInvoice(invoiceId, requestOptions));
  }
  private async __getInvoice(
    invoiceId: string,
    requestOptions?: BillingClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ResellerInvoiceDetail>> {
    const resolvedConfig = this.getResolvedConfig(this.getInvoiceConfig, requestOptions);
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
      .setPath('/v1/reception/reseller/billing/invoices/{invoice_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: resellerInvoiceDetail,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'invoice_id',
        value: invoiceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ResellerInvoiceDetail>(_request);
  }

  /**
   * List the next workspace renewals the reseller's card will be charged for, soonest first
   * @param {BillingClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ResellerUpcomingPaymentsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.billing.listUpcomingPayments()
   */
  listUpcomingPayments(
    requestOptions?: BillingClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ResellerUpcomingPaymentsResponse> {
    return HttpResponsePromise.fromPromise(this.__listUpcomingPayments(requestOptions));
  }
  private async __listUpcomingPayments(
    requestOptions?: BillingClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ResellerUpcomingPaymentsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.listUpcomingPaymentsConfig, requestOptions);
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
      .setPath('/v1/reception/reseller/billing/upcoming')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: resellerUpcomingPaymentsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ResellerUpcomingPaymentsResponse>(_request);
  }
}
