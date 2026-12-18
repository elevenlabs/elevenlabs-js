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
  AttentionPageResponse,
  attentionPageResponse,
} from '../../../../../../../types/AttentionPageResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { ListAttentionRequest } from './requests';
import { AttentionView, attentionView } from '../../../../../../../types/AttentionView';
import {
  AttentionResolutionRequest,
  attentionResolutionRequestRequest,
} from '../types/AttentionResolutionRequest';

export declare namespace AttentionClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Attention operations.
 * Provides methods to interact with Attention-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AttentionClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected retryConfig?: Partial<BaseClientOptions>;

  protected resolveConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for retry.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRetryConfig(config: Partial<BaseClientOptions>): this {
    this.retryConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for resolve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setResolveConfig(config: Partial<BaseClientOptions>): this {
    this.resolveConfig = config;
    return this;
  }

  /**
   * List problems in the workspace's outbound campaigns that need you to act, such as an agent or phone number that can no longer be used, newest first. A campaign with an open item holds back the calls it affects.
   * @param {ElevenLabs.agents.outboundCampaigns.ListAttentionRequest} request
   * @param {AttentionClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AttentionPageResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.attention.list()
   */
  list(
    request: ElevenLabs.agents.outboundCampaigns.ListAttentionRequest = {},
    requestOptions?: AttentionClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AttentionPageResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.agents.outboundCampaigns.ListAttentionRequest = {},
    requestOptions?: AttentionClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AttentionPageResponse>> {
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
      .setPath('/v1/convai/outbound-campaigns/attention')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: attentionPageResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'campaign_id',
        value: request.campaignId,
      })
      .addQueryParam({
        key: 'include_resolved',
        value: request.includeResolved,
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
    return this.client.callWithRawResponse<ElevenLabs.AttentionPageResponse>(_request);
  }

  /**
   * Place the calls a retryable attention item holds back, once its cause is fixed. Resumes the campaign.
   * @param {string} attentionId -
   * @param {AttentionClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AttentionView>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.attention.retry("attentionId")
   */
  retry(
    attentionId: string,
    requestOptions?: AttentionClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AttentionView> {
    return HttpResponsePromise.fromPromise(this.__retry(attentionId, requestOptions));
  }
  private async __retry(
    attentionId: string,
    requestOptions?: AttentionClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AttentionView>> {
    const resolvedConfig = this.getResolvedConfig(this.retryConfig, requestOptions);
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
      .setPath('/v1/convai/outbound-campaigns/attention/{attention_id}/retry')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: attentionView,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'attention_id',
        value: attentionId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AttentionView>(_request);
  }

  /**
   * Close an attention item that can't be retried, recording how it was handled.
   * @param {string} attentionId -
   * @param {ElevenLabs.agents.outboundCampaigns.AttentionResolutionRequest} request
   * @param {AttentionClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AttentionView>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.attention.resolve("attentionId", {
   *         resolution: "resolution"
   *     })
   */
  resolve(
    attentionId: string,
    request: ElevenLabs.agents.outboundCampaigns.AttentionResolutionRequest,
    requestOptions?: AttentionClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AttentionView> {
    return HttpResponsePromise.fromPromise(this.__resolve(attentionId, request, requestOptions));
  }
  private async __resolve(
    attentionId: string,
    request: ElevenLabs.agents.outboundCampaigns.AttentionResolutionRequest,
    requestOptions?: AttentionClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AttentionView>> {
    const resolvedConfig = this.getResolvedConfig(this.resolveConfig, requestOptions);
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
      .setPath('/v1/convai/outbound-campaigns/attention/{attention_id}/resolve')
      .setRequestSchema(attentionResolutionRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: attentionView,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'attention_id',
        value: attentionId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AttentionView>(_request);
  }
}
