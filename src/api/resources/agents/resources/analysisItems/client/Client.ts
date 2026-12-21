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
  AnalysisItemsResponseModel,
  analysisItemsResponseModel,
} from '../../../../../types/AnalysisItemsResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  DeleteAnalysisItemsRequest,
  ListAnalysisItemsRequest,
  ListVersionsAnalysisItemsRequest,
} from './requests';
import {
  CreateAnalysisItemsRequestBody,
  createAnalysisItemsRequestBodyRequest,
} from '../types/CreateAnalysisItemsRequestBody';
import {
  AnalysisItemResponseModel,
  analysisItemResponseModel,
} from '../../../../../types/AnalysisItemResponseModel';
import {
  UpdateAnalysisItemAttachmentsRequestModel,
  updateAnalysisItemAttachmentsRequestModelRequest,
} from '../types/UpdateAnalysisItemAttachmentsRequestModel';
import {
  UpdateAnalysisItemAttachmentsResponseModel,
  updateAnalysisItemAttachmentsResponseModel,
} from '../../../../../types/UpdateAnalysisItemAttachmentsResponseModel';
import {
  UpdateAnalysisItemsRequestBody,
  updateAnalysisItemsRequestBodyRequest,
} from '../types/UpdateAnalysisItemsRequestBody';
import {
  AnalysisItemVersionsResponseModel,
  analysisItemVersionsResponseModel,
} from '../../../../../types/AnalysisItemVersionsResponseModel';
import { DependentAgentsClient } from '../resources/dependentAgents/client/Client';

export declare namespace AnalysisItemsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for AnalysisItems operations.
 * Provides methods to interact with AnalysisItems-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AnalysisItemsClient extends BaseService {
  protected _dependentAgents: DependentAgentsClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get dependentAgents(): DependentAgentsClient {
    return (this._dependentAgents ??= new DependentAgentsClient(this._options));
  }

  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected updateAttachmentsConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected listVersionsConfig?: Partial<BaseClientOptions>;

  protected copyConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for updateAttachments.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateAttachmentsConfig(config: Partial<BaseClientOptions>): this {
    this.updateAttachmentsConfig = config;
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
   * Sets method-level configuration for listVersions.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListVersionsConfig(config: Partial<BaseClientOptions>): this {
    this.listVersionsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for copy.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCopyConfig(config: Partial<BaseClientOptions>): this {
    this.copyConfig = config;
    return this;
  }

  /**
   * List analysis items available in the workspace.
   * @param {ElevenLabs.agents.ListAnalysisItemsRequest} request
   * @param {AnalysisItemsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AnalysisItemsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.analysisItems.list()
   */
  list(
    request: ElevenLabs.agents.ListAnalysisItemsRequest = {},
    requestOptions?: AnalysisItemsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AnalysisItemsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.agents.ListAnalysisItemsRequest = {},
    requestOptions?: AnalysisItemsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AnalysisItemsResponseModel>> {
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
      .setPath('/v1/convai/analysis-items')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: analysisItemsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'kind',
        value: request.kind,
      })
      .addQueryParam({
        key: 'analysis_item_ids',
        value: request.analysisItemIds,
      })
      .addQueryParam({
        key: 'created_by_user_id',
        value: request.createdByUserId,
      })
      .addQueryParam({
        key: 'sort_direction',
        value: request.sortDirection,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AnalysisItemsResponseModel>(_request);
  }

  /**
   * Create a new analysis item (evaluation criterion or data collection) in the workspace.
   * @param {ElevenLabs.agents.CreateAnalysisItemsRequestBody} request
   * @param {AnalysisItemsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AnalysisItemResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.analysisItems.create({
   *         name: "name",
   *         conversationGoalPrompt: "conversationGoalPrompt"
   *     })
   */
  create(
    request: ElevenLabs.agents.CreateAnalysisItemsRequestBody,
    requestOptions?: AnalysisItemsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AnalysisItemResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.agents.CreateAnalysisItemsRequestBody,
    requestOptions?: AnalysisItemsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AnalysisItemResponseModel>> {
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
      .setPath('/v1/convai/analysis-items')
      .setRequestSchema(createAnalysisItemsRequestBodyRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: analysisItemResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AnalysisItemResponseModel>(_request);
  }

  /**
   * Attach or detach one analysis item on multiple agent branches.
   * @param {string} analysisItemId - ID of the requested analysis item.
   * @param {ElevenLabs.agents.UpdateAnalysisItemAttachmentsRequestModel} request
   * @param {AnalysisItemsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.UpdateAnalysisItemAttachmentsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.analysisItems.updateAttachments("analysisItemId", {
   *         source: "user"
   *     })
   */
  updateAttachments(
    analysisItemId: string,
    request: ElevenLabs.agents.UpdateAnalysisItemAttachmentsRequestModel,
    requestOptions?: AnalysisItemsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.UpdateAnalysisItemAttachmentsResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__updateAttachments(analysisItemId, request, requestOptions),
    );
  }
  private async __updateAttachments(
    analysisItemId: string,
    request: ElevenLabs.agents.UpdateAnalysisItemAttachmentsRequestModel,
    requestOptions?: AnalysisItemsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.UpdateAnalysisItemAttachmentsResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.updateAttachmentsConfig, requestOptions);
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
      .setPath('/v1/convai/analysis-items/{analysis_item_id}/attachments')
      .setRequestSchema(updateAnalysisItemAttachmentsRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: updateAnalysisItemAttachmentsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'analysis_item_id',
        value: analysisItemId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.UpdateAnalysisItemAttachmentsResponseModel>(
      _request,
    );
  }

  /**
   * Get an analysis item available in the workspace.
   * @param {string} analysisItemId - ID of the requested analysis item.
   * @param {AnalysisItemsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AnalysisItemResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.analysisItems.get("analysisItemId")
   */
  get(
    analysisItemId: string,
    requestOptions?: AnalysisItemsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AnalysisItemResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(analysisItemId, requestOptions));
  }
  private async __get(
    analysisItemId: string,
    requestOptions?: AnalysisItemsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AnalysisItemResponseModel>> {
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
      .setPath('/v1/convai/analysis-items/{analysis_item_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: analysisItemResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'analysis_item_id',
        value: analysisItemId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AnalysisItemResponseModel>(_request);
  }

  /**
   * Update an analysis item. Publishes a new version when the content changes.
   * @param {string} analysisItemId - ID of the requested analysis item.
   * @param {ElevenLabs.agents.UpdateAnalysisItemsRequestBody} request
   * @param {AnalysisItemsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AnalysisItemResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.analysisItems.update("analysisItemId", {
   *         name: "name",
   *         conversationGoalPrompt: "conversationGoalPrompt"
   *     })
   */
  update(
    analysisItemId: string,
    request: ElevenLabs.agents.UpdateAnalysisItemsRequestBody,
    requestOptions?: AnalysisItemsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AnalysisItemResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(analysisItemId, request, requestOptions));
  }
  private async __update(
    analysisItemId: string,
    request: ElevenLabs.agents.UpdateAnalysisItemsRequestBody,
    requestOptions?: AnalysisItemsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AnalysisItemResponseModel>> {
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
      .setPath('/v1/convai/analysis-items/{analysis_item_id}')
      .setRequestSchema(updateAnalysisItemsRequestBodyRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: analysisItemResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'analysis_item_id',
        value: analysisItemId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AnalysisItemResponseModel>(_request);
  }

  /**
   * Delete an analysis item and all of its versions from the workspace.
   * @param {string} analysisItemId - ID of the requested analysis item.
   * @param {ElevenLabs.agents.DeleteAnalysisItemsRequest} request
   * @param {AnalysisItemsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.analysisItems.delete("analysisItemId")
   */
  delete(
    analysisItemId: string,
    request: ElevenLabs.agents.DeleteAnalysisItemsRequest = {},
    requestOptions?: AnalysisItemsClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__delete(analysisItemId, request, requestOptions));
  }
  private async __delete(
    analysisItemId: string,
    request: ElevenLabs.agents.DeleteAnalysisItemsRequest = {},
    requestOptions?: AnalysisItemsClient.RequestOptions,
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
      .setPath('/v1/convai/analysis-items/{analysis_item_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'analysis_item_id',
        value: analysisItemId,
      })
      .addQueryParam({
        key: 'force',
        value: request.force,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }

  /**
   * List the published versions of an analysis item, newest first.
   * @param {string} analysisItemId - ID of the requested analysis item.
   * @param {ElevenLabs.agents.ListVersionsAnalysisItemsRequest} request
   * @param {AnalysisItemsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AnalysisItemVersionsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.analysisItems.listVersions("analysisItemId")
   */
  listVersions(
    analysisItemId: string,
    request: ElevenLabs.agents.ListVersionsAnalysisItemsRequest = {},
    requestOptions?: AnalysisItemsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AnalysisItemVersionsResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__listVersions(analysisItemId, request, requestOptions),
    );
  }
  private async __listVersions(
    analysisItemId: string,
    request: ElevenLabs.agents.ListVersionsAnalysisItemsRequest = {},
    requestOptions?: AnalysisItemsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AnalysisItemVersionsResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.listVersionsConfig, requestOptions);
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
      .setPath('/v1/convai/analysis-items/{analysis_item_id}/versions')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: analysisItemVersionsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'analysis_item_id',
        value: analysisItemId,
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
    return this.client.callWithRawResponse<ElevenLabs.AnalysisItemVersionsResponseModel>(_request);
  }

  /**
   * Create a new analysis item from this item's current definition.
   * @param {string} analysisItemId - ID of the requested analysis item.
   * @param {AnalysisItemsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AnalysisItemResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.analysisItems.copy("analysisItemId")
   */
  copy(
    analysisItemId: string,
    requestOptions?: AnalysisItemsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AnalysisItemResponseModel> {
    return HttpResponsePromise.fromPromise(this.__copy(analysisItemId, requestOptions));
  }
  private async __copy(
    analysisItemId: string,
    requestOptions?: AnalysisItemsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AnalysisItemResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.copyConfig, requestOptions);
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
      .setPath('/v1/convai/analysis-items/{analysis_item_id}/copy')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: analysisItemResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'analysis_item_id',
        value: analysisItemId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AnalysisItemResponseModel>(_request);
  }
}
