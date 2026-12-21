import * as core from '../../../../../../../../core';
import type * as ElevenLabs from '../../../../../../..';
import { BaseService } from '../../../../../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../../../../../http/types';
import { RequestBuilder } from '../../../../../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../../../../../http/serialization/base-serializer';
import { ElevenLabsError } from '../../../../../../../../http/errors/throwable-error';
import {
  HttpResponsePromise,
  WithRawResponse,
} from '../../../../../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../../../../../http/utils/supplier';
import { ElevenLabsEnvironment } from '../../../../../../../../http/environment';
import {
  CampaignCallsResponse,
  campaignCallsResponse,
} from '../../../../../../../types/CampaignCallsResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { ExportCallsRequest, ListCallsRequest } from './requests';

export declare namespace CallsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Calls operations.
 * Provides methods to interact with Calls-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class CallsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected exportConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for export.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setExportConfig(config: Partial<BaseClientOptions>): this {
    this.exportConfig = config;
    return this;
  }

  /**
   * List the calls of an outbound campaign, newest first: first contacts, retries, callbacks and redirects, whether queued, under way or done.
   * @param {string} campaignId -
   * @param {ElevenLabs.agents.outboundCampaigns.ListCallsRequest} request
   * @param {CallsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CampaignCallsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.calls.list("campaignId")
   */
  list(
    campaignId: string,
    request: ElevenLabs.agents.outboundCampaigns.ListCallsRequest = {},
    requestOptions?: CallsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CampaignCallsResponse> {
    return HttpResponsePromise.fromPromise(this.__list(campaignId, request, requestOptions));
  }
  private async __list(
    campaignId: string,
    request: ElevenLabs.agents.outboundCampaigns.ListCallsRequest = {},
    requestOptions?: CallsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CampaignCallsResponse>> {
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
      .setPath('/v1/convai/outbound-campaigns/campaigns/{campaign_id}/calls')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: campaignCallsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'campaign_id',
        value: campaignId,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'lead_id',
        value: request.leadId,
      })
      .addQueryParam({
        key: 'status',
        value: request.status,
      })
      .addQueryParam({
        key: 'call_result',
        value: request.callResult,
      })
      .addQueryParam({
        key: 'stage',
        value: request.stage,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CampaignCallsResponse>(_request);
  }

  /**
   * Download every call of a campaign, with its lead and conversation results, as CSV.
   * @param {string} campaignId -
   * @param {ElevenLabs.agents.outboundCampaigns.ExportCallsRequest} request
   * @param {CallsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - Campaign calls CSV.
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.calls.export("campaignId")
   */
  export(
    campaignId: string,
    request: ElevenLabs.agents.outboundCampaigns.ExportCallsRequest = {},
    requestOptions?: CallsClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__export(campaignId, request, requestOptions));
  }
  private async __export(
    campaignId: string,
    request: ElevenLabs.agents.outboundCampaigns.ExportCallsRequest = {},
    requestOptions?: CallsClient.RequestOptions,
  ): Promise<WithRawResponse<ReadableStream<Uint8Array>>> {
    const resolvedConfig = this.getResolvedConfig(this.exportConfig, requestOptions);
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
      .setPath('/v1/convai/outbound-campaigns/campaigns/{campaign_id}/export')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Binary,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'campaign_id',
        value: campaignId,
      })
      .addQueryParam({
        key: 'limit',
        value: request.limit,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }
}
