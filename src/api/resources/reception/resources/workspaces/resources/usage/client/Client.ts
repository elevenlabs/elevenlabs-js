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
  ResellerWorkspacesUsageResponse,
  resellerWorkspacesUsageResponse,
} from '../../../../../../../types/ResellerWorkspacesUsageResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { GetUsageRequest, ListUsageRequest } from './requests';
import {
  ResellerWorkspaceUsage,
  resellerWorkspaceUsage,
} from '../../../../../../../types/ResellerWorkspaceUsage';

export declare namespace UsageClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Usage operations.
 * Provides methods to interact with Usage-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class UsageClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for get.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetConfig(config: Partial<BaseClientOptions>): this {
    this.getConfig = config;
    return this;
  }

  /**
   * Usage per channel over the window for each workspace attributed to the caller's reseller, with cursor-based pagination; a workspace with no usage has empty totals. On an enterprise contract usage counts by when it was recorded, the same windows ElevenLabs bills from; otherwise by when the conversation started
   * @param {ElevenLabs.reception.workspaces.ListUsageRequest} request
   * @param {UsageClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ResellerWorkspacesUsageResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.workspaces.usage.list({
   *         startUnix: 1,
   *         endUnix: 1
   *     })
   */
  list(
    request: ElevenLabs.reception.workspaces.ListUsageRequest,
    requestOptions?: UsageClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ResellerWorkspacesUsageResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.reception.workspaces.ListUsageRequest,
    requestOptions?: UsageClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ResellerWorkspacesUsageResponse>> {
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
      .setPath('/v1/reception/reseller/workspaces/usage')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: resellerWorkspacesUsageResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'start_unix',
        value: request.startUnix,
      })
      .addQueryParam({
        key: 'end_unix',
        value: request.endUnix,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ResellerWorkspacesUsageResponse>(_request);
  }

  /**
   * Usage per channel for one workspace over the window
   * @param {string} workspaceId - ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.
   * @param {ElevenLabs.reception.workspaces.GetUsageRequest} request
   * @param {UsageClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ResellerWorkspaceUsage>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.workspaces.usage.get("3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93", {
   *         startUnix: 1,
   *         endUnix: 1
   *     })
   */
  get(
    workspaceId: string,
    request: ElevenLabs.reception.workspaces.GetUsageRequest,
    requestOptions?: UsageClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ResellerWorkspaceUsage> {
    return HttpResponsePromise.fromPromise(this.__get(workspaceId, request, requestOptions));
  }
  private async __get(
    workspaceId: string,
    request: ElevenLabs.reception.workspaces.GetUsageRequest,
    requestOptions?: UsageClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ResellerWorkspaceUsage>> {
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
      .setPath('/v1/reception/reseller/workspaces/{workspace_id}/usage')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: resellerWorkspaceUsage,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'workspace_id',
        value: workspaceId,
      })
      .addQueryParam({
        key: 'start_unix',
        value: request.startUnix,
      })
      .addQueryParam({
        key: 'end_unix',
        value: request.endUnix,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ResellerWorkspaceUsage>(_request);
  }
}
