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
  BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost,
  bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostRequest,
} from '../types/BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost';
import {
  WorkspaceAnalyticsQueryResponseModel,
  workspaceAnalyticsQueryResponseModel,
} from '../../../../../types/WorkspaceAnalyticsQueryResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost,
  bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostRequest,
} from '../types/BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost';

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
  protected getUsageByProductOverTimeConfig?: Partial<BaseClientOptions>;

  protected getUsageConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for getUsageByProductOverTime.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetUsageByProductOverTimeConfig(config: Partial<BaseClientOptions>): this {
    this.getUsageByProductOverTimeConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getUsage.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetUsageConfig(config: Partial<BaseClientOptions>): this {
    this.getUsageConfig = config;
    return this;
  }

  /**
   * Returns credit usage broken down by product type over time, for workspaces billed in credits. The response is a tabular structure with columns, column_types, column_units, and rows. Some id columns also get a display-name column, such as user_label or voice_name, appended after the existing columns. For workspaces billed by cost, ranges that reach the date the workspace moved to cost billing return an error; use /v1/workspace/analytics/usage instead.
   * @param {ElevenLabs.workspace.BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost} request
   * @param {UsageClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WorkspaceAnalyticsQueryResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.usage.getUsageByProductOverTime({
   *         startTime: 1,
   *         endTime: 1
   *     })
   */
  getUsageByProductOverTime(
    request: ElevenLabs.workspace.BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost,
    requestOptions?: UsageClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WorkspaceAnalyticsQueryResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__getUsageByProductOverTime(request, requestOptions),
    );
  }
  private async __getUsageByProductOverTime(
    request: ElevenLabs.workspace.BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost,
    requestOptions?: UsageClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WorkspaceAnalyticsQueryResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(
      this.getUsageByProductOverTimeConfig,
      requestOptions,
    );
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
      .setPath('/v1/workspace/analytics/query/usage-by-product-over-time')
      .setRequestSchema(
        bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostRequest,
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: workspaceAnalyticsQueryResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WorkspaceAnalyticsQueryResponseModel>(
      _request,
    );
  }

  /**
   * Returns the base cost of the workspace's usage over time, bucketed by UTC day. The response is a tabular structure with columns, column_types, column_units, and rows, with one row per group and bucket. `total_cost` is the base cost in the workspace's currency (excluding overage surcharges) and `total_charge_count` is the billed quantity. Usage can be grouped or filtered by at most two of `user_id`, `hashed_xi_api_key`, `region`, `reporting_workspace_id`, `billing_group_id`, `product_type`, `surface` and `actor`, and grouping by two of them requires an `eq` or `in` filter on one. `model`, `request_source`, `fiat_charge_type` and `fiat_currency` can always be added. Some id columns also get a display-name column, such as user_label, appended after the existing columns.
   * @param {ElevenLabs.workspace.BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost} request
   * @param {UsageClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WorkspaceAnalyticsQueryResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.usage.getUsage({
   *         startTime: 1,
   *         endTime: 1,
   *         intervalSeconds: 1
   *     })
   */
  getUsage(
    request: ElevenLabs.workspace.BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost,
    requestOptions?: UsageClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WorkspaceAnalyticsQueryResponseModel> {
    return HttpResponsePromise.fromPromise(this.__getUsage(request, requestOptions));
  }
  private async __getUsage(
    request: ElevenLabs.workspace.BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost,
    requestOptions?: UsageClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WorkspaceAnalyticsQueryResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getUsageConfig, requestOptions);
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
      .setPath('/v1/workspace/analytics/usage')
      .setRequestSchema(bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: workspaceAnalyticsQueryResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WorkspaceAnalyticsQueryResponseModel>(
      _request,
    );
  }
}
