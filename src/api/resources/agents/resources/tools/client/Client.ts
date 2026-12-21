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
import { ToolsResponseModel, toolsResponseModel } from '../../../../../types/ToolsResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  DeleteToolsRequest,
  GetDependentAgentsToolsRequest,
  GetToolsRequest,
  ListToolsRequest,
} from './requests';
import { ToolRequestModel, toolRequestModelRequest } from '../../../../../types/ToolRequestModel';
import { ToolResponseModel, toolResponseModel } from '../../../../../types/ToolResponseModel';
import {
  GetToolDependentAgentsResponseModel,
  getToolDependentAgentsResponseModel,
} from '../../../../../types/GetToolDependentAgentsResponseModel';
import { ExecutionsClient } from '../resources/executions/client/Client';

export declare namespace ToolsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Tools operations.
 * Provides methods to interact with Tools-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ToolsClient extends BaseService {
  protected _executions: ExecutionsClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get executions(): ExecutionsClient {
    return (this._executions ??= new ExecutionsClient(this._options));
  }

  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected getDependentAgentsConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for getDependentAgents.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetDependentAgentsConfig(config: Partial<BaseClientOptions>): this {
    this.getDependentAgentsConfig = config;
    return this;
  }

  /**
   * Get all available tools in the workspace.
   * @param {ElevenLabs.agents.ListToolsRequest} request
   * @param {ToolsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ToolsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tools.list()
   */
  list(
    request: ElevenLabs.agents.ListToolsRequest = {},
    requestOptions?: ToolsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ToolsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.agents.ListToolsRequest = {},
    requestOptions?: ToolsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ToolsResponseModel>> {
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
      .setPath('/v1/convai/tools')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: toolsResponseModel,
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
        key: 'sort_direction',
        value: request.sortDirection,
      })
      .addQueryParam({
        key: 'sort_by',
        value: request.sortBy,
      })
      .addQueryParam({
        key: 'used_by_agent_id',
        value: request.usedByAgentId,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ToolsResponseModel>(_request);
  }

  /**
   * Add a new tool to the available tools in the workspace.
   * @param {ElevenLabs.ToolRequestModel} request
   * @param {ToolsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ToolResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tools.create({
   *         toolConfig: {
   *             name: "name",
   *             description: "description",
   *             apiSchema: {
   *                 url: "url"
   *             }
   *         }
   *     })
   */
  create(
    request: ElevenLabs.ToolRequestModel,
    requestOptions?: ToolsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ToolResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.ToolRequestModel,
    requestOptions?: ToolsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ToolResponseModel>> {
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
      .setPath('/v1/convai/tools')
      .setRequestSchema(toolRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: toolResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ToolResponseModel>(_request);
  }

  /**
   * Get tool that is available in the workspace.
   * @param {string} toolId - ID of the requested tool.
   * @param {ElevenLabs.agents.GetToolsRequest} request
   * @param {ToolsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ToolResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tools.get("toolId")
   */
  get(
    toolId: string,
    request: ElevenLabs.agents.GetToolsRequest = {},
    requestOptions?: ToolsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ToolResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(toolId, request, requestOptions));
  }
  private async __get(
    toolId: string,
    request: ElevenLabs.agents.GetToolsRequest = {},
    requestOptions?: ToolsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ToolResponseModel>> {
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
      .setPath('/v1/convai/tools/{tool_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: toolResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'tool_id',
        value: toolId,
      })
      .addQueryParam({
        key: 'environment',
        value: request.environment,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ToolResponseModel>(_request);
  }

  /**
   * Update tool that is available in the workspace.
   * @param {string} toolId - ID of the requested tool.
   * @param {ElevenLabs.ToolRequestModel} request
   * @param {ToolsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ToolResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tools.update("toolId", {
   *         toolConfig: {
   *             name: "name",
   *             description: "description",
   *             apiSchema: {
   *                 url: "url"
   *             }
   *         }
   *     })
   */
  update(
    toolId: string,
    request: ElevenLabs.ToolRequestModel,
    requestOptions?: ToolsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ToolResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(toolId, request, requestOptions));
  }
  private async __update(
    toolId: string,
    request: ElevenLabs.ToolRequestModel,
    requestOptions?: ToolsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ToolResponseModel>> {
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
      .setPath('/v1/convai/tools/{tool_id}')
      .setRequestSchema(toolRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: toolResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'tool_id',
        value: toolId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ToolResponseModel>(_request);
  }

  /**
   * Delete tool from the workspace.
   * @param {string} toolId - ID of the requested tool.
   * @param {ElevenLabs.agents.DeleteToolsRequest} request
   * @param {ToolsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tools.delete("toolId")
   */
  delete(
    toolId: string,
    request: ElevenLabs.agents.DeleteToolsRequest = {},
    requestOptions?: ToolsClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__delete(toolId, request, requestOptions));
  }
  private async __delete(
    toolId: string,
    request: ElevenLabs.agents.DeleteToolsRequest = {},
    requestOptions?: ToolsClient.RequestOptions,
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
      .setPath('/v1/convai/tools/{tool_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'tool_id',
        value: toolId,
      })
      .addQueryParam({
        key: 'force',
        value: request.force,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }

  /**
   * Get a list of agents depending on this tool
   * @param {string} toolId - ID of the requested tool.
   * @param {ElevenLabs.agents.GetDependentAgentsToolsRequest} request
   * @param {ToolsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetToolDependentAgentsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tools.getDependentAgents("toolId")
   */
  getDependentAgents(
    toolId: string,
    request: ElevenLabs.agents.GetDependentAgentsToolsRequest = {},
    requestOptions?: ToolsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetToolDependentAgentsResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__getDependentAgents(toolId, request, requestOptions),
    );
  }
  private async __getDependentAgents(
    toolId: string,
    request: ElevenLabs.agents.GetDependentAgentsToolsRequest = {},
    requestOptions?: ToolsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetToolDependentAgentsResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getDependentAgentsConfig, requestOptions);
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
      .setPath('/v1/convai/tools/{tool_id}/dependent-agents')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getToolDependentAgentsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'tool_id',
        value: toolId,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'include_branches',
        value: request.includeBranches,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetToolDependentAgentsResponseModel>(
      _request,
    );
  }
}
