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
  GetTestInvocationsPageResponseModel,
  getTestInvocationsPageResponseModel,
} from '../../../../../../../types/GetTestInvocationsPageResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { ListInvocationsRequest } from './requests';
import {
  GetTestSuiteInvocationResponseModel,
  getTestSuiteInvocationResponseModel,
} from '../../../../../../../types/GetTestSuiteInvocationResponseModel';
import {
  UpdateTestSuiteInvocationRequestModel,
  updateTestSuiteInvocationRequestModelRequest,
} from '../types/UpdateTestSuiteInvocationRequestModel';
import {
  ResubmitTestsRequestModel,
  resubmitTestsRequestModelRequest,
} from '../types/ResubmitTestsRequestModel';

export declare namespace InvocationsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Invocations operations.
 * Provides methods to interact with Invocations-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class InvocationsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected cancelConfig?: Partial<BaseClientOptions>;

  protected resubmitConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for update.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.updateConfig = config;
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
   * Sets method-level configuration for resubmit.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setResubmitConfig(config: Partial<BaseClientOptions>): this {
    this.resubmitConfig = config;
    return this;
  }

  /**
   * Lists all test invocations with pagination support and optional search filtering.
   * @param {ElevenLabs.agents.tests.ListInvocationsRequest} request
   * @param {InvocationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetTestInvocationsPageResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tests.invocations.list()
   */
  list(
    request: ElevenLabs.agents.tests.ListInvocationsRequest = {},
    requestOptions?: InvocationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetTestInvocationsPageResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.agents.tests.ListInvocationsRequest = {},
    requestOptions?: InvocationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetTestInvocationsPageResponseModel>> {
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
      .setPath('/v1/convai/test-invocations')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getTestInvocationsPageResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'agent_id',
        value: request.agentId,
      })
      .addQueryParam({
        key: 'branch_id',
        value: request.branchId,
      })
      .addQueryParam({
        key: 'created_by_user_id',
        value: request.createdByUserId,
      })
      .addQueryParam({
        key: 'test_id',
        value: request.testId,
      })
      .addQueryParam({
        key: 'start_time',
        value: request.startTime,
      })
      .addQueryParam({
        key: 'end_time',
        value: request.endTime,
      })
      .addQueryParam({
        key: 'version_id',
        value: request.versionId,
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
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetTestInvocationsPageResponseModel>(
      _request,
    );
  }

  /**
   * Gets a test invocation by ID.
   * @param {string} testInvocationId - The id of a test invocation. This is returned when tests are run.
   * @param {InvocationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetTestSuiteInvocationResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tests.invocations.get("testInvocationId")
   */
  get(
    testInvocationId: string,
    requestOptions?: InvocationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetTestSuiteInvocationResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(testInvocationId, requestOptions));
  }
  private async __get(
    testInvocationId: string,
    requestOptions?: InvocationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetTestSuiteInvocationResponseModel>> {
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
      .setPath('/v1/convai/test-invocations/{test_invocation_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getTestSuiteInvocationResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'test_invocation_id',
        value: testInvocationId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetTestSuiteInvocationResponseModel>(
      _request,
    );
  }

  /**
   * Updates the user-provided name of a test invocation.
   * @param {string} testInvocationId - The id of a test invocation. This is returned when tests are run.
   * @param {ElevenLabs.agents.tests.UpdateTestSuiteInvocationRequestModel} request
   * @param {InvocationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetTestSuiteInvocationResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tests.invocations.update("testInvocationId", {
   *         name: "name"
   *     })
   */
  update(
    testInvocationId: string,
    request: ElevenLabs.agents.tests.UpdateTestSuiteInvocationRequestModel,
    requestOptions?: InvocationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetTestSuiteInvocationResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__update(testInvocationId, request, requestOptions),
    );
  }
  private async __update(
    testInvocationId: string,
    request: ElevenLabs.agents.tests.UpdateTestSuiteInvocationRequestModel,
    requestOptions?: InvocationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetTestSuiteInvocationResponseModel>> {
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
      .setMethod('PATCH')
      .setPath('/v1/convai/test-invocations/{test_invocation_id}')
      .setRequestSchema(updateTestSuiteInvocationRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getTestSuiteInvocationResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'test_invocation_id',
        value: testInvocationId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetTestSuiteInvocationResponseModel>(
      _request,
    );
  }

  /**
   * Cancels all pending runs in a test invocation.
   * @param {string} testInvocationId - The id of a test invocation. This is returned when tests are run.
   * @param {InvocationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tests.invocations.cancel("testInvocationId")
   */
  cancel(
    testInvocationId: string,
    requestOptions?: InvocationsClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__cancel(testInvocationId, requestOptions));
  }
  private async __cancel(
    testInvocationId: string,
    requestOptions?: InvocationsClient.RequestOptions,
  ): Promise<WithRawResponse<void>> {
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
      .setPath('/v1/convai/test-invocations/{test_invocation_id}/cancel')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 204,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'test_invocation_id',
        value: testInvocationId,
      })
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }

  /**
   * Resubmits specific test runs from a test invocation.
   * @param {string} testInvocationId - The id of a test invocation. This is returned when tests are run.
   * @param {ElevenLabs.agents.tests.ResubmitTestsRequestModel} request
   * @param {InvocationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tests.invocations.resubmit("testInvocationId", {
   *         testRunIds: ["testRunIds"],
   *         agentId: "agentId"
   *     })
   */
  resubmit(
    testInvocationId: string,
    request: ElevenLabs.agents.tests.ResubmitTestsRequestModel,
    requestOptions?: InvocationsClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(
      this.__resubmit(testInvocationId, request, requestOptions),
    );
  }
  private async __resubmit(
    testInvocationId: string,
    request: ElevenLabs.agents.tests.ResubmitTestsRequestModel,
    requestOptions?: InvocationsClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
    const resolvedConfig = this.getResolvedConfig(this.resubmitConfig, requestOptions);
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
      .setPath('/v1/convai/test-invocations/{test_invocation_id}/resubmit')
      .setRequestSchema(resubmitTestsRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'test_invocation_id',
        value: testInvocationId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }
}
