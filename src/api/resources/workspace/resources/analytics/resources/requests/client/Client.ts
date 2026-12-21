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
  BodyListApiRequestsV1WorkspaceAnalyticsRequestsPost,
  bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostRequest,
} from '../types/BodyListApiRequestsV1WorkspaceAnalyticsRequestsPost';
import {
  WorkspaceAnalyticsQueryResponseModel,
  workspaceAnalyticsQueryResponseModel,
} from '../../../../../../../types/WorkspaceAnalyticsQueryResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';

export declare namespace RequestsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Requests operations.
 * Provides methods to interact with Requests-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class RequestsClient extends BaseService {
  protected getConfig?: Partial<BaseClientOptions>;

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
   * Returns a list of API requests. Supports filtering by time range, column filters, and search terms. At least one of start_time or end_time must be provided. An optional sort parameter controls timestamp ordering. Results are ordered by timestamp. Descending if end_time is used, ascending if start_time is used. The response is a tabular structure with columns, column_types, column_units, and rows.
   * @param {ElevenLabs.workspace.analytics.BodyListApiRequestsV1WorkspaceAnalyticsRequestsPost} request
   * @param {RequestsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WorkspaceAnalyticsQueryResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.analytics.requests.get({})
   */
  get(
    request: ElevenLabs.workspace.analytics.BodyListApiRequestsV1WorkspaceAnalyticsRequestsPost = {},
    requestOptions?: RequestsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WorkspaceAnalyticsQueryResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: ElevenLabs.workspace.analytics.BodyListApiRequestsV1WorkspaceAnalyticsRequestsPost = {},
    requestOptions?: RequestsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WorkspaceAnalyticsQueryResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'xi-api-key': resolvedConfig.apiKey ?? process.env?.['ELEVENLABS_API_KEY'],
      ...resolvedConfig.headers,
    });
    const _request = await (async () => {
      let _requestBuilder = new RequestBuilder()
        .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
        .setBaseUrl(resolvedBaseUrl)
        .setMethod('POST')
        .setPath('/v1/workspace/analytics/requests')
        .setRequestSchema(bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostRequest)
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: workspaceAnalyticsQueryResponseModel,
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([422]);
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.WorkspaceAnalyticsQueryResponseModel>(
      _request,
    );
  }
}
