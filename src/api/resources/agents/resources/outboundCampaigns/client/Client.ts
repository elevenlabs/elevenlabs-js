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
  CampaignPageResponse,
  campaignPageResponse,
} from '../../../../../types/CampaignPageResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListOutboundCampaignsRequest } from './requests';
import {
  PauseAllCampaignsResponse,
  pauseAllCampaignsResponse,
} from '../../../../../types/PauseAllCampaignsResponse';
import {
  StopAllCampaignsResponse,
  stopAllCampaignsResponse,
} from '../../../../../types/StopAllCampaignsResponse';
import {
  SubmitCampaignRequest,
  submitCampaignRequestRequest,
} from '../types/SubmitCampaignRequest';
import {
  SubmitCampaignResponse,
  submitCampaignResponse,
} from '../../../../../types/SubmitCampaignResponse';
import { CampaignResponse, campaignResponse } from '../../../../../types/CampaignResponse';
import {
  CampaignProgressResponse,
  campaignProgressResponse,
} from '../../../../../types/CampaignProgressResponse';
import {
  CampaignFollowUpRequestsResponse,
  campaignFollowUpRequestsResponse,
} from '../../../../../types/CampaignFollowUpRequestsResponse';
import { ConfigClient } from '../resources/config/client/Client';
import { LeadsClient } from '../resources/leads/client/Client';
import { CallsClient } from '../resources/calls/client/Client';
import { AttentionClient } from '../resources/attention/client/Client';

export declare namespace OutboundCampaignsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for OutboundCampaigns operations.
 * Provides methods to interact with OutboundCampaigns-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class OutboundCampaignsClient extends BaseService {
  protected _config: ConfigClient | undefined;
  protected _leads: LeadsClient | undefined;
  protected _calls: CallsClient | undefined;
  protected _attention: AttentionClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get config(): ConfigClient {
    return (this._config ??= new ConfigClient(this._options));
  }

  public get leads(): LeadsClient {
    return (this._leads ??= new LeadsClient(this._options));
  }

  public get calls(): CallsClient {
    return (this._calls ??= new CallsClient(this._options));
  }

  public get attention(): AttentionClient {
    return (this._attention ??= new AttentionClient(this._options));
  }

  protected listConfig?: Partial<BaseClientOptions>;

  protected pauseAllConfig?: Partial<BaseClientOptions>;

  protected stopAllConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected getProgressConfig?: Partial<BaseClientOptions>;

  protected getFollowUpRequestsConfig?: Partial<BaseClientOptions>;

  protected pauseConfig?: Partial<BaseClientOptions>;

  protected resumeConfig?: Partial<BaseClientOptions>;

  protected stopConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for pauseAll.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setPauseAllConfig(config: Partial<BaseClientOptions>): this {
    this.pauseAllConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for stopAll.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setStopAllConfig(config: Partial<BaseClientOptions>): this {
    this.stopAllConfig = config;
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
   * Sets method-level configuration for getProgress.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetProgressConfig(config: Partial<BaseClientOptions>): this {
    this.getProgressConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getFollowUpRequests.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetFollowUpRequestsConfig(config: Partial<BaseClientOptions>): this {
    this.getFollowUpRequestsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for pause.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setPauseConfig(config: Partial<BaseClientOptions>): this {
    this.pauseConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for resume.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setResumeConfig(config: Partial<BaseClientOptions>): this {
    this.resumeConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for stop.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setStopConfig(config: Partial<BaseClientOptions>): this {
    this.stopConfig = config;
    return this;
  }

  /**
   * List the workspace's outbound campaigns, newest first.
   * @param {ElevenLabs.agents.ListOutboundCampaignsRequest} request
   * @param {OutboundCampaignsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CampaignPageResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.list()
   */
  list(
    request: ElevenLabs.agents.ListOutboundCampaignsRequest = {},
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CampaignPageResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.agents.ListOutboundCampaignsRequest = {},
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CampaignPageResponse>> {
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
      .setPath('/v1/convai/outbound-campaigns/campaigns')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: campaignPageResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'status',
        value: request.status,
      })
      .addQueryParam({
        key: 'agent_id',
        value: request.agentId,
      })
      .addQueryParam({
        key: 'channel',
        value: request.channel,
      })
      .addQueryParam({
        key: 'mode',
        value: request.mode,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CampaignPageResponse>(_request);
  }

  /**
   * Pause every running outbound campaign in the workspace. Paused campaigns place no new calls until resumed.
   * @param {OutboundCampaignsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.PauseAllCampaignsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.pauseAll()
   */
  pauseAll(
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.PauseAllCampaignsResponse> {
    return HttpResponsePromise.fromPromise(this.__pauseAll(requestOptions));
  }
  private async __pauseAll(
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.PauseAllCampaignsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.pauseAllConfig, requestOptions);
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
      .setPath('/v1/convai/outbound-campaigns/campaigns/pause-all')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: pauseAllCampaignsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .build();
    return this.client.callWithRawResponse<ElevenLabs.PauseAllCampaignsResponse>(_request);
  }

  /**
   * Stop every outbound campaign in the workspace that hasn't finished. Returns `202` while calls already placed are still finishing.
   * @param {OutboundCampaignsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.StopAllCampaignsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.stopAll()
   */
  stopAll(
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.StopAllCampaignsResponse> {
    return HttpResponsePromise.fromPromise(this.__stopAll(requestOptions));
  }
  private async __stopAll(
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.StopAllCampaignsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.stopAllConfig, requestOptions);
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
      .setPath('/v1/convai/outbound-campaigns/campaigns/stop-all')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: stopAllCampaignsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .build();
    return this.client.callWithRawResponse<ElevenLabs.StopAllCampaignsResponse>(_request);
  }

  /**
   * Create an outbound campaign that calls or messages each recipient with the agent, within the policy's calling windows, retrying and following up as it allows. Returns `201` for a new campaign. A repeated request, matched by `idempotency_key` or else by its body, returns the existing campaign with `created` false.
   * @param {ElevenLabs.agents.SubmitCampaignRequest} request
   * @param {OutboundCampaignsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.SubmitCampaignResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.create({
   *         callName: "callName",
   *         agentId: "agentId",
   *         recipients: [{}],
   *         channelConfig: {
   *             agentPhoneNumberId: "agentPhoneNumberId"
   *         }
   *     })
   */
  create(
    request: ElevenLabs.agents.SubmitCampaignRequest,
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.SubmitCampaignResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.agents.SubmitCampaignRequest,
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.SubmitCampaignResponse>> {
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
      .setPath('/v1/convai/outbound-campaigns/campaigns/submit')
      .setRequestSchema(submitCampaignRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: submitCampaignResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.SubmitCampaignResponse>(_request);
  }

  /**
   * Get an outbound campaign and its lead counts.
   * @param {string} campaignId -
   * @param {OutboundCampaignsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CampaignResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.get("campaignId")
   */
  get(
    campaignId: string,
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CampaignResponse> {
    return HttpResponsePromise.fromPromise(this.__get(campaignId, requestOptions));
  }
  private async __get(
    campaignId: string,
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CampaignResponse>> {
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
      .setPath('/v1/convai/outbound-campaigns/campaigns/{campaign_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: campaignResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'campaign_id',
        value: campaignId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CampaignResponse>(_request);
  }

  /**
   * Get where an outbound campaign's leads and calls stand, and when its next call is due.
   * @param {string} campaignId -
   * @param {OutboundCampaignsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CampaignProgressResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.getProgress("campaignId")
   */
  getProgress(
    campaignId: string,
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CampaignProgressResponse> {
    return HttpResponsePromise.fromPromise(this.__getProgress(campaignId, requestOptions));
  }
  private async __getProgress(
    campaignId: string,
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CampaignProgressResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getProgressConfig, requestOptions);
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
      .setPath('/v1/convai/outbound-campaigns/campaigns/{campaign_id}/progress')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: campaignProgressResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'campaign_id',
        value: campaignId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CampaignProgressResponse>(_request);
  }

  /**
   * Count the callbacks and redirects contacts asked for during an outbound campaign's calls.
   * @param {string} campaignId -
   * @param {OutboundCampaignsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CampaignFollowUpRequestsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.getFollowUpRequests("campaignId")
   */
  getFollowUpRequests(
    campaignId: string,
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CampaignFollowUpRequestsResponse> {
    return HttpResponsePromise.fromPromise(this.__getFollowUpRequests(campaignId, requestOptions));
  }
  private async __getFollowUpRequests(
    campaignId: string,
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CampaignFollowUpRequestsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getFollowUpRequestsConfig, requestOptions);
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
      .setPath('/v1/convai/outbound-campaigns/campaigns/{campaign_id}/follow-up-requests')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: campaignFollowUpRequestsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'campaign_id',
        value: campaignId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CampaignFollowUpRequestsResponse>(_request);
  }

  /**
   * Pause an outbound campaign. It places no new calls until resumed; calls already placed carry on.
   * @param {string} campaignId -
   * @param {OutboundCampaignsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CampaignResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.pause("campaignId")
   */
  pause(
    campaignId: string,
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CampaignResponse> {
    return HttpResponsePromise.fromPromise(this.__pause(campaignId, requestOptions));
  }
  private async __pause(
    campaignId: string,
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CampaignResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.pauseConfig, requestOptions);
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
      .setPath('/v1/convai/outbound-campaigns/campaigns/{campaign_id}/pause')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: campaignResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'campaign_id',
        value: campaignId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CampaignResponse>(_request);
  }

  /**
   * Resume a paused outbound campaign, including calls an attention item held back.
   * @param {string} campaignId -
   * @param {OutboundCampaignsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CampaignResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.resume("campaignId")
   */
  resume(
    campaignId: string,
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CampaignResponse> {
    return HttpResponsePromise.fromPromise(this.__resume(campaignId, requestOptions));
  }
  private async __resume(
    campaignId: string,
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CampaignResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.resumeConfig, requestOptions);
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
      .setPath('/v1/convai/outbound-campaigns/campaigns/{campaign_id}/resume')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: campaignResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'campaign_id',
        value: campaignId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CampaignResponse>(_request);
  }

  /**
   * Stop an outbound campaign for good: queued calls are cancelled and no lead is called again. Returns `202` with the campaign `stopping` while calls already placed are still finishing.
   * @param {string} campaignId -
   * @param {OutboundCampaignsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CampaignResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.stop("campaignId")
   */
  stop(
    campaignId: string,
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CampaignResponse> {
    return HttpResponsePromise.fromPromise(this.__stop(campaignId, requestOptions));
  }
  private async __stop(
    campaignId: string,
    requestOptions?: OutboundCampaignsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CampaignResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.stopConfig, requestOptions);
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
      .setPath('/v1/convai/outbound-campaigns/campaigns/{campaign_id}/stop')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: campaignResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'campaign_id',
        value: campaignId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CampaignResponse>(_request);
  }
}
