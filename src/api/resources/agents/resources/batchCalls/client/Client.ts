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
  BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost,
  bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostRequest,
} from '../types/BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost';
import { BatchCallResponse, batchCallResponse } from '../../../../../types/BatchCallResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  WorkspaceBatchCallsResponse,
  workspaceBatchCallsResponse,
} from '../../../../../types/WorkspaceBatchCallsResponse';
import { ExportBatchCallsRequest, ListBatchCallsRequest } from './requests';
import {
  BatchCallDetailedResponse,
  batchCallDetailedResponse,
} from '../../../../../types/BatchCallDetailedResponse';

export declare namespace BatchCallsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for BatchCalls operations.
 * Provides methods to interact with BatchCalls-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class BatchCallsClient extends BaseService {
  protected createConfig?: Partial<BaseClientOptions>;

  protected listConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected cancelConfig?: Partial<BaseClientOptions>;

  protected retryConfig?: Partial<BaseClientOptions>;

  protected exportConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for cancel.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCancelConfig(config: Partial<BaseClientOptions>): this {
    this.cancelConfig = config;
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
   * Sets method-level configuration for export.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setExportConfig(config: Partial<BaseClientOptions>): this {
    this.exportConfig = config;
    return this;
  }

  /**
   * Submit a batch call request to schedule calls for multiple recipients.
   * @param {ElevenLabs.agents.BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost} request
   * @param {BatchCallsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.BatchCallResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.batchCalls.create({
   *         callName: "callName",
   *         agentId: "agentId",
   *         recipients: [{}]
   *     })
   */
  create(
    request: ElevenLabs.agents.BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost,
    requestOptions?: BatchCallsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.BatchCallResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.agents.BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost,
    requestOptions?: BatchCallsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.BatchCallResponse>> {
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
      .setPath('/v1/convai/batch-calling/submit')
      .setRequestSchema(bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: batchCallResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.BatchCallResponse>(_request);
  }

  /**
   * Get all batch calls for the current workspace.
   * @param {ElevenLabs.agents.ListBatchCallsRequest} request
   * @param {BatchCallsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WorkspaceBatchCallsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.batchCalls.list()
   */
  list(
    request: ElevenLabs.agents.ListBatchCallsRequest = {},
    requestOptions?: BatchCallsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WorkspaceBatchCallsResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.agents.ListBatchCallsRequest = {},
    requestOptions?: BatchCallsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WorkspaceBatchCallsResponse>> {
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
      .setPath('/v1/convai/batch-calling/workspace')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: workspaceBatchCallsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'limit',
        value: request.limit,
      })
      .addQueryParam({
        key: 'last_doc',
        value: request.lastDoc,
      })
      .addQueryParam({
        key: 'agent_id',
        value: request.agentId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WorkspaceBatchCallsResponse>(_request);
  }

  /**
   * Get detailed information about a batch call including all recipients.
   * @param {string} batchId -
   * @param {BatchCallsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.BatchCallDetailedResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.batchCalls.get("batchId")
   */
  get(
    batchId: string,
    requestOptions?: BatchCallsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.BatchCallDetailedResponse> {
    return HttpResponsePromise.fromPromise(this.__get(batchId, requestOptions));
  }
  private async __get(
    batchId: string,
    requestOptions?: BatchCallsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.BatchCallDetailedResponse>> {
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
      .setPath('/v1/convai/batch-calling/{batch_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: batchCallDetailedResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'batch_id',
        value: batchId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.BatchCallDetailedResponse>(_request);
  }

  /**
   * Permanently delete a batch call and all recipient records. Conversations remain in history.
   * @param {string} batchId -
   * @param {BatchCallsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.batchCalls.delete("batchId")
   */
  delete(
    batchId: string,
    requestOptions?: BatchCallsClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__delete(batchId, requestOptions));
  }
  private async __delete(
    batchId: string,
    requestOptions?: BatchCallsClient.RequestOptions,
  ): Promise<WithRawResponse<void>> {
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
      .setPath('/v1/convai/batch-calling/{batch_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 204,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'batch_id',
        value: batchId,
      })
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }

  /**
   * Cancel a running batch call and set all recipients to cancelled status.
   * @param {string} batchId -
   * @param {BatchCallsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.BatchCallResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.batchCalls.cancel("batchId")
   */
  cancel(
    batchId: string,
    requestOptions?: BatchCallsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.BatchCallResponse> {
    return HttpResponsePromise.fromPromise(this.__cancel(batchId, requestOptions));
  }
  private async __cancel(
    batchId: string,
    requestOptions?: BatchCallsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.BatchCallResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.cancelConfig, requestOptions);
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
      .setPath('/v1/convai/batch-calling/{batch_id}/cancel')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: batchCallResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'batch_id',
        value: batchId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.BatchCallResponse>(_request);
  }

  /**
   * Retry a batch call, calling failed and no-response recipients again.
   * @param {string} batchId -
   * @param {BatchCallsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.BatchCallResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.batchCalls.retry("batchId")
   */
  retry(
    batchId: string,
    requestOptions?: BatchCallsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.BatchCallResponse> {
    return HttpResponsePromise.fromPromise(this.__retry(batchId, requestOptions));
  }
  private async __retry(
    batchId: string,
    requestOptions?: BatchCallsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.BatchCallResponse>> {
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
      .setPath('/v1/convai/batch-calling/{batch_id}/retry')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: batchCallResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'batch_id',
        value: batchId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.BatchCallResponse>(_request);
  }

  /**
   * Download all recipients and conversation results for a batch call as CSV, including calls that are still in progress.
   * @param {string} batchId -
   * @param {ElevenLabs.agents.ExportBatchCallsRequest} request
   * @param {BatchCallsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - Batch call results CSV.
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.batchCalls.export("batchId")
   */
  export(
    batchId: string,
    request: ElevenLabs.agents.ExportBatchCallsRequest = {},
    requestOptions?: BatchCallsClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__export(batchId, request, requestOptions));
  }
  private async __export(
    batchId: string,
    request: ElevenLabs.agents.ExportBatchCallsRequest = {},
    requestOptions?: BatchCallsClient.RequestOptions,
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
      .setPath('/v1/convai/batch-calling/{batch_id}/export')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Binary,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'batch_id',
        value: batchId,
      })
      .addQueryParam({
        key: 'limit',
        value: request.limit,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }
}
