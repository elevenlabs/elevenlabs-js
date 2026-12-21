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
  GetAgentKnowledgebaseSizeResponseModel,
  getAgentKnowledgebaseSizeResponseModel,
} from '../../../../../types/GetAgentKnowledgebaseSizeResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  GetKnowledgeBaseListResponseModel,
  getKnowledgeBaseListResponseModel,
} from '../../../../../types/GetKnowledgeBaseListResponseModel';
import { ListKnowledgeBaseRequest, SearchKnowledgeBaseRequest } from './requests';
import {
  BodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost,
  bodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPostRequest,
} from '../types/BodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost';
import {
  GetOrCreateRagIndexesKnowledgeBaseResponseValue,
  getOrCreateRagIndexesKnowledgeBaseResponseValue,
} from '../types/GetOrCreateRagIndexesKnowledgeBaseResponseValue';
import {
  KnowledgeBaseContentSearchResponseModel,
  knowledgeBaseContentSearchResponseModel,
} from '../../../../../types/KnowledgeBaseContentSearchResponseModel';
import { DocumentsClient } from '../resources/documents/client/Client';
import { CrawlJobsClient } from '../resources/crawlJobs/client/Client';
import { DocumentClient } from '../resources/document/client/Client';

export declare namespace KnowledgeBaseClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for KnowledgeBase operations.
 * Provides methods to interact with KnowledgeBase-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class KnowledgeBaseClient extends BaseService {
  protected _documents: DocumentsClient | undefined;
  protected _crawlJobs: CrawlJobsClient | undefined;
  protected _document: DocumentClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get documents(): DocumentsClient {
    return (this._documents ??= new DocumentsClient(this._options));
  }

  public get crawlJobs(): CrawlJobsClient {
    return (this._crawlJobs ??= new CrawlJobsClient(this._options));
  }

  public get document(): DocumentClient {
    return (this._document ??= new DocumentClient(this._options));
  }

  protected sizeConfig?: Partial<BaseClientOptions>;

  protected listConfig?: Partial<BaseClientOptions>;

  protected getOrCreateRagIndexesConfig?: Partial<BaseClientOptions>;

  protected searchConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for size.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSizeConfig(config: Partial<BaseClientOptions>): this {
    this.sizeConfig = config;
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
   * Sets method-level configuration for getOrCreateRagIndexes.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetOrCreateRagIndexesConfig(config: Partial<BaseClientOptions>): this {
    this.getOrCreateRagIndexesConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for search.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSearchConfig(config: Partial<BaseClientOptions>): this {
    this.searchConfig = config;
    return this;
  }

  /**
   * Returns the number of pages in the agent's knowledge base.
   * @param {string} agentId -
   * @param {KnowledgeBaseClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetAgentKnowledgebaseSizeResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.size("agentId")
   */
  size(
    agentId: string,
    requestOptions?: KnowledgeBaseClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetAgentKnowledgebaseSizeResponseModel> {
    return HttpResponsePromise.fromPromise(this.__size(agentId, requestOptions));
  }
  private async __size(
    agentId: string,
    requestOptions?: KnowledgeBaseClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetAgentKnowledgebaseSizeResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.sizeConfig, requestOptions);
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
      .setPath('/v1/convai/agent/{agent_id}/knowledge-base/size')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getAgentKnowledgebaseSizeResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetAgentKnowledgebaseSizeResponseModel>(
      _request,
    );
  }

  /**
   * Get a list of available knowledge base documents
   * @param {ElevenLabs.agents.ListKnowledgeBaseRequest} request
   * @param {KnowledgeBaseClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetKnowledgeBaseListResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.list()
   */
  list(
    request: ElevenLabs.agents.ListKnowledgeBaseRequest = {},
    requestOptions?: KnowledgeBaseClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetKnowledgeBaseListResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.agents.ListKnowledgeBaseRequest = {},
    requestOptions?: KnowledgeBaseClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetKnowledgeBaseListResponseModel>> {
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
      .setPath('/v1/convai/knowledge-base')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getKnowledgeBaseListResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'show_only_owned_documents',
        value: request.showOnlyOwnedDocuments,
      })
      .addQueryParam({
        key: 'created_by_user_id',
        value: request.createdByUserId,
      })
      .addQueryParam({
        key: 'types',
        value: request.types,
      })
      .addQueryParam({
        key: 'parent_folder_id',
        value: request.parentFolderId,
      })
      .addQueryParam({
        key: 'ancestor_folder_id',
        value: request.ancestorFolderId,
      })
      .addQueryParam({
        key: 'folders_first',
        value: request.foldersFirst,
      })
      .addQueryParam({
        key: 'sort_direction',
        value: request.sortDirection,
      })
      .addQueryParam({
        key: 'sort_by',
        value: request.sortBy,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetKnowledgeBaseListResponseModel>(_request);
  }

  /**
   * Retrieves and/or creates RAG indexes for multiple knowledge base documents in a single request. Maximum 100 items per request.
   * @param {ElevenLabs.agents.BodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost} request
   * @param {KnowledgeBaseClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, ElevenLabs.agents.GetOrCreateRagIndexesKnowledgeBaseResponseValue>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.getOrCreateRagIndexes({
   *         items: [{
   *             documentId: "documentId",
   *             createIfMissing: true,
   *             model: "e5_mistral_7b_instruct"
   *         }]
   *     })
   */
  getOrCreateRagIndexes(
    request: ElevenLabs.agents.BodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost,
    requestOptions?: KnowledgeBaseClient.RequestOptions,
  ): HttpResponsePromise<
    Record<string, ElevenLabs.agents.GetOrCreateRagIndexesKnowledgeBaseResponseValue>
  > {
    return HttpResponsePromise.fromPromise(this.__getOrCreateRagIndexes(request, requestOptions));
  }
  private async __getOrCreateRagIndexes(
    request: ElevenLabs.agents.BodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost,
    requestOptions?: KnowledgeBaseClient.RequestOptions,
  ): Promise<
    WithRawResponse<
      Record<string, ElevenLabs.agents.GetOrCreateRagIndexesKnowledgeBaseResponseValue>
    >
  > {
    const resolvedConfig = this.getResolvedConfig(this.getOrCreateRagIndexesConfig, requestOptions);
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
      .setPath('/v1/convai/knowledge-base/rag-index')
      .setRequestSchema(bodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(
          core.serialization.string(),
          getOrCreateRagIndexesKnowledgeBaseResponseValue,
        ),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<
      Record<string, ElevenLabs.agents.GetOrCreateRagIndexesKnowledgeBaseResponseValue>
    >(_request);
  }

  /**
   * Fuzzy text search over knowledge base document content
   * @param {ElevenLabs.agents.SearchKnowledgeBaseRequest} request
   * @param {KnowledgeBaseClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.KnowledgeBaseContentSearchResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.search({
   *         query: "query"
   *     })
   */
  search(
    request: ElevenLabs.agents.SearchKnowledgeBaseRequest,
    requestOptions?: KnowledgeBaseClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.KnowledgeBaseContentSearchResponseModel> {
    return HttpResponsePromise.fromPromise(this.__search(request, requestOptions));
  }
  private async __search(
    request: ElevenLabs.agents.SearchKnowledgeBaseRequest,
    requestOptions?: KnowledgeBaseClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.KnowledgeBaseContentSearchResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.searchConfig, requestOptions);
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
      .setPath('/v1/convai/knowledge-base/search')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: knowledgeBaseContentSearchResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'query',
        value: request.query,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'types',
        value: request.types,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.KnowledgeBaseContentSearchResponseModel>(
      _request,
    );
  }
}
