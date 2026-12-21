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
  WorkspaceConfigResponse,
  workspaceConfigResponse,
} from '../../../../../../../types/WorkspaceConfigResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import {
  ReplaceWorkspaceConfigRequest,
  replaceWorkspaceConfigRequestRequest,
} from '../types/ReplaceWorkspaceConfigRequest';

export declare namespace ConfigClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Config operations.
 * Provides methods to interact with Config-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ConfigClient extends BaseService {
  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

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
   * Get the workspace's outbound campaign configuration: the default policy new campaigns take, and per-agent overrides.
   * @param {ConfigClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WorkspaceConfigResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.config.get()
   */
  get(
    requestOptions?: ConfigClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WorkspaceConfigResponse> {
    return HttpResponsePromise.fromPromise(this.__get(requestOptions));
  }
  private async __get(
    requestOptions?: ConfigClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WorkspaceConfigResponse>> {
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
      .setPath('/v1/convai/outbound-campaigns/config')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: workspaceConfigResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WorkspaceConfigResponse>(_request);
  }

  /**
   * Create or replace the workspace's outbound campaign configuration. Send the `version` you last read as `expected_version`, or omit it to create the first configuration. A configuration changed since you read it is not replaced. Campaigns keep the policy they started with.
   * @param {ElevenLabs.agents.outboundCampaigns.ReplaceWorkspaceConfigRequest} request
   * @param {ConfigClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WorkspaceConfigResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.outboundCampaigns.config.update({
   *         config: {}
   *     })
   */
  update(
    request: ElevenLabs.agents.outboundCampaigns.ReplaceWorkspaceConfigRequest,
    requestOptions?: ConfigClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WorkspaceConfigResponse> {
    return HttpResponsePromise.fromPromise(this.__update(request, requestOptions));
  }
  private async __update(
    request: ElevenLabs.agents.outboundCampaigns.ReplaceWorkspaceConfigRequest,
    requestOptions?: ConfigClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WorkspaceConfigResponse>> {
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
      .setMethod('PUT')
      .setPath('/v1/convai/outbound-campaigns/config')
      .setRequestSchema(replaceWorkspaceConfigRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: workspaceConfigResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WorkspaceConfigResponse>(_request);
  }
}
