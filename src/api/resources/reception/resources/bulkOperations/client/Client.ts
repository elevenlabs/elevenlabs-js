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
  BulkOperationsResponse,
  bulkOperationsResponse,
} from '../../../../../types/BulkOperationsResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListBulkOperationsRequest } from './requests';
import {
  CreateBulkOperationRequest,
  createBulkOperationRequestRequest,
} from '../types/CreateBulkOperationRequest';
import {
  BulkOperationResponse,
  bulkOperationResponse,
} from '../../../../../types/BulkOperationResponse';

export declare namespace BulkOperationsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for BulkOperations operations.
 * Provides methods to interact with BulkOperations-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class BulkOperationsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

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
   * The reseller's bulk operations, newest first, without their rows.
   * @param {ElevenLabs.reception.ListBulkOperationsRequest} request
   * @param {BulkOperationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.BulkOperationsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.bulkOperations.list()
   */
  list(
    request: ElevenLabs.reception.ListBulkOperationsRequest = {},
    requestOptions?: BulkOperationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.BulkOperationsResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.reception.ListBulkOperationsRequest = {},
    requestOptions?: BulkOperationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.BulkOperationsResponse>> {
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
      .setPath('/v1/reception/reseller/bulk-operations')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: bulkOperationsResponse,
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
    return this.client.callWithRawResponse<ElevenLabs.BulkOperationsResponse>(_request);
  }

  /**
   * Run one operation over up to 250 rows. Every row is checked first; then the batch runs in the background. Poll it for each row's outcome. `provision_workspace` rows take the body of `POST /v1/reception/reseller/workspaces`, without `idempotency_key`.
   * @param {ElevenLabs.reception.CreateBulkOperationRequest} request
   * @param {BulkOperationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.BulkOperationResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.bulkOperations.create({
   *         operation: "operation",
   *         idempotencyKey: "idempotencyKey",
   *         rows: [{
   *             rows: {}
   *         }]
   *     })
   */
  create(
    request: ElevenLabs.reception.CreateBulkOperationRequest,
    requestOptions?: BulkOperationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.BulkOperationResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.reception.CreateBulkOperationRequest,
    requestOptions?: BulkOperationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.BulkOperationResponse>> {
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
      .setPath('/v1/reception/reseller/bulk-operations')
      .setRequestSchema(createBulkOperationRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: bulkOperationResponse,
        contentType: ContentType.Json,
        status: 202,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.BulkOperationResponse>(_request);
  }

  /**
   * A bulk operation's status and every row's outcome.
   * @param {string} batchId - ID of the bulk operation.
   * @param {BulkOperationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.BulkOperationResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.bulkOperations.get("batchId")
   */
  get(
    batchId: string,
    requestOptions?: BulkOperationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.BulkOperationResponse> {
    return HttpResponsePromise.fromPromise(this.__get(batchId, requestOptions));
  }
  private async __get(
    batchId: string,
    requestOptions?: BulkOperationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.BulkOperationResponse>> {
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
      .setPath('/v1/reception/reseller/bulk-operations/{batch_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: bulkOperationResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'batch_id',
        value: batchId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.BulkOperationResponse>(_request);
  }
}
