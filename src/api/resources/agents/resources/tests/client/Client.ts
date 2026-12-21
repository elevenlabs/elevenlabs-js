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
  CreateTestsRequestBody,
  createTestsRequestBodyRequest,
} from '../types/CreateTestsRequestBody';
import {
  CreateAgentTestResponseModel,
  createAgentTestResponseModel,
} from '../../../../../types/CreateAgentTestResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost,
  bodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostRequest,
} from '../types/BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost';
import { GetTestsResponse, getTestsResponse } from '../types/GetTestsResponse';
import {
  UpdateTestsRequestBody,
  updateTestsRequestBodyRequest,
} from '../types/UpdateTestsRequestBody';
import { UpdateTestsResponse, updateTestsResponse } from '../types/UpdateTestsResponse';
import {
  ListTestsByIdsRequestModel,
  listTestsByIdsRequestModelRequest,
} from '../types/ListTestsByIdsRequestModel';
import {
  GetTestsSummariesByIdsResponseModel,
  getTestsSummariesByIdsResponseModel,
} from '../../../../../types/GetTestsSummariesByIdsResponseModel';
import {
  GetTestsPageResponseModel,
  getTestsPageResponseModel,
} from '../../../../../types/GetTestsPageResponseModel';
import { ListTestsRequest } from './requests';
import { FoldersClient } from '../resources/folders/client/Client';
import { InvocationsClient } from '../resources/invocations/client/Client';

export declare namespace TestsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Tests operations.
 * Provides methods to interact with Tests-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TestsClient extends BaseService {
  protected _folders: FoldersClient | undefined;
  protected _invocations: InvocationsClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get folders(): FoldersClient {
    return (this._folders ??= new FoldersClient(this._options));
  }

  public get invocations(): InvocationsClient {
    return (this._invocations ??= new InvocationsClient(this._options));
  }

  protected createConfig?: Partial<BaseClientOptions>;

  protected moveConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected summariesConfig?: Partial<BaseClientOptions>;

  protected listConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for move.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setMoveConfig(config: Partial<BaseClientOptions>): this {
    this.moveConfig = config;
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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for summaries.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSummariesConfig(config: Partial<BaseClientOptions>): this {
    this.summariesConfig = config;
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
   * Creates a new agent response test.
   * @param {ElevenLabs.agents.CreateTestsRequestBody} request
   * @param {TestsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CreateAgentTestResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tests.create({
   *         name: "name"
   *     })
   */
  create(
    request: ElevenLabs.agents.CreateTestsRequestBody,
    requestOptions?: TestsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CreateAgentTestResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.agents.CreateTestsRequestBody,
    requestOptions?: TestsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CreateAgentTestResponseModel>> {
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
      .setPath('/v1/convai/agent-testing/create')
      .setRequestSchema(createTestsRequestBodyRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: createAgentTestResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CreateAgentTestResponseModel>(_request);
  }

  /**
   * Moves multiple tests or folders from one folder to another.
   * @param {ElevenLabs.agents.BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost} request
   * @param {TestsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Tests or folders successfully moved to another folder
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tests.move({
   *         entityIds: ["entityIds"]
   *     })
   */
  move(
    request: ElevenLabs.agents.BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost,
    requestOptions?: TestsClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__move(request, requestOptions));
  }
  private async __move(
    request: ElevenLabs.agents.BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost,
    requestOptions?: TestsClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
    const resolvedConfig = this.getResolvedConfig(this.moveConfig, requestOptions);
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
      .setPath('/v1/convai/agent-testing/bulk-move')
      .setRequestSchema(bodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }

  /**
   * Gets an agent response test by ID.
   * @param {string} testId - The id of a chat response test. This is returned on test creation.
   * @param {TestsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.agents.GetTestsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tests.get("TeaqRRdTcIfIu2i7BYfT")
   */
  get(
    testId: string,
    requestOptions?: TestsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.agents.GetTestsResponse> {
    return HttpResponsePromise.fromPromise(this.__get(testId, requestOptions));
  }
  private async __get(
    testId: string,
    requestOptions?: TestsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.agents.GetTestsResponse>> {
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
      .setPath('/v1/convai/agent-testing/{test_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getTestsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'test_id',
        value: testId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.agents.GetTestsResponse>(_request);
  }

  /**
   * Updates an agent response test by ID.
   * @param {string} testId - The id of a chat response test. This is returned on test creation.
   * @param {ElevenLabs.agents.UpdateTestsRequestBody} request
   * @param {TestsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.agents.UpdateTestsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tests.update("TeaqRRdTcIfIu2i7BYfT", {
   *         name: "name"
   *     })
   */
  update(
    testId: string,
    request: ElevenLabs.agents.UpdateTestsRequestBody,
    requestOptions?: TestsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.agents.UpdateTestsResponse> {
    return HttpResponsePromise.fromPromise(this.__update(testId, request, requestOptions));
  }
  private async __update(
    testId: string,
    request: ElevenLabs.agents.UpdateTestsRequestBody,
    requestOptions?: TestsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.agents.UpdateTestsResponse>> {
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
      .setPath('/v1/convai/agent-testing/{test_id}')
      .setRequestSchema(updateTestsRequestBodyRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: updateTestsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'test_id',
        value: testId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.agents.UpdateTestsResponse>(_request);
  }

  /**
   * Deletes an agent response test by ID.
   * @param {string} testId - The id of a chat response test. This is returned on test creation.
   * @param {TestsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tests.delete("TeaqRRdTcIfIu2i7BYfT")
   */
  delete(
    testId: string,
    requestOptions?: TestsClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__delete(testId, requestOptions));
  }
  private async __delete(
    testId: string,
    requestOptions?: TestsClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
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
      .setPath('/v1/convai/agent-testing/{test_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'test_id',
        value: testId,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }

  /**
   * Gets agent response test summaries for the requested test IDs.
   * @param {ElevenLabs.agents.ListTestsByIdsRequestModel} request
   * @param {TestsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetTestsSummariesByIdsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tests.summaries({
   *         testIds: ["testIds"]
   *     })
   */
  summaries(
    request: ElevenLabs.agents.ListTestsByIdsRequestModel,
    requestOptions?: TestsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetTestsSummariesByIdsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__summaries(request, requestOptions));
  }
  private async __summaries(
    request: ElevenLabs.agents.ListTestsByIdsRequestModel,
    requestOptions?: TestsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetTestsSummariesByIdsResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.summariesConfig, requestOptions);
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
      .setPath('/v1/convai/agent-testing/summaries')
      .setRequestSchema(listTestsByIdsRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getTestsSummariesByIdsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetTestsSummariesByIdsResponseModel>(
      _request,
    );
  }

  /**
   * Lists all agent response tests with pagination support and optional search filtering.
   * @param {ElevenLabs.agents.ListTestsRequest} request
   * @param {TestsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetTestsPageResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tests.list()
   */
  list(
    request: ElevenLabs.agents.ListTestsRequest = {},
    requestOptions?: TestsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetTestsPageResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.agents.ListTestsRequest = {},
    requestOptions?: TestsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetTestsPageResponseModel>> {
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
      .setPath('/v1/convai/agent-testing')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getTestsPageResponseModel,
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
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'parent_folder_id',
        value: request.parentFolderId,
      })
      .addQueryParam({
        key: 'types',
        value: request.types,
      })
      .addQueryParam({
        key: 'include_folders',
        value: request.includeFolders,
      })
      .addQueryParam({
        key: 'sort_mode',
        value: request.sortMode,
      })
      .addQueryParam({
        key: 'sharing_mode',
        value: request.sharingMode,
      })
      .addQueryParam({
        key: 'created_by_user_id',
        value: request.createdByUserId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetTestsPageResponseModel>(_request);
  }
}
