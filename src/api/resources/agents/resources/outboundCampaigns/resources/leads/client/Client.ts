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
  CampaignLeadsResponse,
  campaignLeadsResponse,
} from '../../../../../../../types/CampaignLeadsResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { ListLeadsRequest } from './requests';
import { AddLeadsRequest, addLeadsRequestRequest } from '../types/AddLeadsRequest';
import { AddLeadsResponse, addLeadsResponse } from '../../../../../../../types/AddLeadsResponse';
import {
  LeadDetailResponse,
  leadDetailResponse,
} from '../../../../../../../types/LeadDetailResponse';
import {
  SuppressLeadResponse,
  suppressLeadResponse,
} from '../../../../../../../types/SuppressLeadResponse';

export declare namespace LeadsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Leads operations.
 * Provides methods to interact with Leads-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class LeadsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * List the leads of an outbound campaign, one per recipient.
   * @param {string} campaignId -
   * @param {ElevenLabs.agents.outboundCampaigns.ListLeadsRequest} request
   * @param {LeadsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CampaignLeadsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.leads.list("campaignId")
   */
  list(
    campaignId: string,
    request: ElevenLabs.agents.outboundCampaigns.ListLeadsRequest = {},
    requestOptions?: LeadsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CampaignLeadsResponse> {
    return HttpResponsePromise.fromPromise(this.__list(campaignId, request, requestOptions));
  }
  private async __list(
    campaignId: string,
    request: ElevenLabs.agents.outboundCampaigns.ListLeadsRequest = {},
    requestOptions?: LeadsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CampaignLeadsResponse>> {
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
      .setPath('/v1/convai/outbound-campaigns/campaigns/{campaign_id}/leads')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: campaignLeadsResponse,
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
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'status',
        value: request.status,
      })
      .addQueryParam({
        key: 'disposition',
        value: request.disposition,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CampaignLeadsResponse>(_request);
  }

  /**
   * Add recipients to an outbound campaign that isn't a draft, stopping, stopped or failed. Recipients whose `id` the campaign already has are skipped, and a `completed` campaign becomes `active` again.
   * @param {string} campaignId -
   * @param {ElevenLabs.agents.outboundCampaigns.AddLeadsRequest} request
   * @param {LeadsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddLeadsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.leads.create("campaignId", {
   *         recipients: [{}]
   *     })
   */
  create(
    campaignId: string,
    request: ElevenLabs.agents.outboundCampaigns.AddLeadsRequest,
    requestOptions?: LeadsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddLeadsResponse> {
    return HttpResponsePromise.fromPromise(this.__create(campaignId, request, requestOptions));
  }
  private async __create(
    campaignId: string,
    request: ElevenLabs.agents.outboundCampaigns.AddLeadsRequest,
    requestOptions?: LeadsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AddLeadsResponse>> {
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
      .setPath('/v1/convai/outbound-campaigns/campaigns/{campaign_id}/leads')
      .setRequestSchema(addLeadsRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: addLeadsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'campaign_id',
        value: campaignId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AddLeadsResponse>(_request);
  }

  /**
   * Get one lead of an outbound campaign.
   * @param {string} campaignId -
   * @param {string} leadId -
   * @param {LeadsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.LeadDetailResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.leads.get("campaignId", "leadId")
   */
  get(
    campaignId: string,
    leadId: string,
    requestOptions?: LeadsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.LeadDetailResponse> {
    return HttpResponsePromise.fromPromise(this.__get(campaignId, leadId, requestOptions));
  }
  private async __get(
    campaignId: string,
    leadId: string,
    requestOptions?: LeadsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.LeadDetailResponse>> {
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
      .setPath('/v1/convai/outbound-campaigns/campaigns/{campaign_id}/leads/{lead_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: leadDetailResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'campaign_id',
        value: campaignId,
      })
      .addPathParam({
        key: 'lead_id',
        value: leadId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.LeadDetailResponse>(_request);
  }

  /**
   * Remove a lead from an outbound campaign so it is never called again. Returns `202` when a call already placed may still go through.
   * @param {string} campaignId -
   * @param {string} leadId -
   * @param {LeadsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.SuppressLeadResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.leads.delete("campaignId", "leadId")
   */
  delete(
    campaignId: string,
    leadId: string,
    requestOptions?: LeadsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.SuppressLeadResponse> {
    return HttpResponsePromise.fromPromise(this.__delete(campaignId, leadId, requestOptions));
  }
  private async __delete(
    campaignId: string,
    leadId: string,
    requestOptions?: LeadsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.SuppressLeadResponse>> {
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
      .setPath('/v1/convai/outbound-campaigns/campaigns/{campaign_id}/leads/{lead_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: suppressLeadResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'campaign_id',
        value: campaignId,
      })
      .addPathParam({
        key: 'lead_id',
        value: leadId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.SuppressLeadResponse>(_request);
  }
}
