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
  ListCrawlJobsResponseModel,
  listCrawlJobsResponseModel,
} from '../../../../../../../types/ListCrawlJobsResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { ListCrawlJobsRequest } from './requests';
import {
  BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost,
  bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostRequest,
} from '../types/BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost';
import {
  CreateCrawlJobResponseModel,
  createCrawlJobResponseModel,
} from '../../../../../../../types/CreateCrawlJobResponseModel';
import {
  GetCrawlJobResponseModel,
  getCrawlJobResponseModel,
} from '../../../../../../../types/GetCrawlJobResponseModel';

export declare namespace CrawlJobsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for CrawlJobs operations.
 * Provides methods to interact with CrawlJobs-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class CrawlJobsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected cancelConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for cancel.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCancelConfig(config: Partial<BaseClientOptions>): this {
    this.cancelConfig = config;
    return this;
  }

  /**
   * Get a list of ongoing and recent crawl jobs for the user.
   * @param {ElevenLabs.agents.knowledgeBase.ListCrawlJobsRequest} request
   * @param {CrawlJobsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ListCrawlJobsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.crawlJobs.list()
   */
  list(
    request: ElevenLabs.agents.knowledgeBase.ListCrawlJobsRequest = {},
    requestOptions?: CrawlJobsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ListCrawlJobsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.agents.knowledgeBase.ListCrawlJobsRequest = {},
    requestOptions?: CrawlJobsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ListCrawlJobsResponseModel>> {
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
      .setPath('/v1/convai/knowledge-base/crawl')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: listCrawlJobsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'include_job_ids',
        value: request.includeJobIds,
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
    return this.client.callWithRawResponse<ElevenLabs.ListCrawlJobsResponseModel>(_request);
  }

  /**
   * Create a crawl job to crawl the given URL with specified depth and page limits.
   * @param {ElevenLabs.agents.knowledgeBase.BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost} request
   * @param {CrawlJobsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CreateCrawlJobResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.crawlJobs.create({
   *         url: "url"
   *     })
   */
  create(
    request: ElevenLabs.agents.knowledgeBase.BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost,
    requestOptions?: CrawlJobsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CreateCrawlJobResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.agents.knowledgeBase.BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost,
    requestOptions?: CrawlJobsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CreateCrawlJobResponseModel>> {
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
      .setPath('/v1/convai/knowledge-base/crawl')
      .setRequestSchema(bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: createCrawlJobResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CreateCrawlJobResponseModel>(_request);
  }

  /**
   * Get details about a specific crawl job including status and progress.
   * @param {string} crawlJobId - The id of the crawl job to retrieve
   * @param {CrawlJobsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetCrawlJobResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.crawlJobs.get("crawlJobId")
   */
  get(
    crawlJobId: string,
    requestOptions?: CrawlJobsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetCrawlJobResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(crawlJobId, requestOptions));
  }
  private async __get(
    crawlJobId: string,
    requestOptions?: CrawlJobsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetCrawlJobResponseModel>> {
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
      .setPath('/v1/convai/knowledge-base/crawl/{crawl_job_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getCrawlJobResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'crawl_job_id',
        value: crawlJobId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetCrawlJobResponseModel>(_request);
  }

  /**
   * Cancel a crawl job and delete all associated documents and folders.
   * @param {string} crawlJobId - The id of the crawl job to retrieve
   * @param {CrawlJobsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.crawlJobs.cancel("crawlJobId")
   */
  cancel(
    crawlJobId: string,
    requestOptions?: CrawlJobsClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__cancel(crawlJobId, requestOptions));
  }
  private async __cancel(
    crawlJobId: string,
    requestOptions?: CrawlJobsClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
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
      .setPath('/v1/convai/knowledge-base/crawl/{crawl_job_id}/cancel')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'crawl_job_id',
        value: crawlJobId,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }
}
