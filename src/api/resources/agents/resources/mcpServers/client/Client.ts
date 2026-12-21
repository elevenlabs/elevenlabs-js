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
  McpServersResponseModel,
  mcpServersResponseModel,
} from '../../../../../types/McpServersResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  McpServerRequestModel,
  mcpServerRequestModelRequest,
} from '../types/McpServerRequestModel';
import {
  McpServerResponseModel,
  mcpServerResponseModel,
} from '../../../../../types/McpServerResponseModel';
import {
  McpServerConfigUpdateRequestModel,
  mcpServerConfigUpdateRequestModelRequest,
} from '../types/McpServerConfigUpdateRequestModel';
import { ToolsClient } from '../resources/tools/client/Client';
import { ToolApprovalsClient } from '../resources/toolApprovals/client/Client';
import { ToolConfigsClient } from '../resources/toolConfigs/client/Client';

export declare namespace McpServersClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for McpServers operations.
 * Provides methods to interact with McpServers-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class McpServersClient extends BaseService {
  protected _tools: ToolsClient | undefined;
  protected _toolApprovals: ToolApprovalsClient | undefined;
  protected _toolConfigs: ToolConfigsClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get tools(): ToolsClient {
    return (this._tools ??= new ToolsClient(this._options));
  }

  public get toolApprovals(): ToolApprovalsClient {
    return (this._toolApprovals ??= new ToolApprovalsClient(this._options));
  }

  public get toolConfigs(): ToolConfigsClient {
    return (this._toolConfigs ??= new ToolConfigsClient(this._options));
  }

  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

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
   * Retrieve all MCP server configurations available in the workspace.
   * @param {McpServersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.McpServersResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mcpServers.list()
   */
  list(
    requestOptions?: McpServersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.McpServersResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(requestOptions));
  }
  private async __list(
    requestOptions?: McpServersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.McpServersResponseModel>> {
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
      .setPath('/v1/convai/mcp-servers')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: mcpServersResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .build();
    return this.client.callWithRawResponse<ElevenLabs.McpServersResponseModel>(_request);
  }

  /**
   * Create a new MCP server configuration in the workspace.
   * @param {ElevenLabs.agents.McpServerRequestModel} request
   * @param {McpServersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.McpServerResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mcpServers.create({
   *         config: {
   *             url: "url",
   *             name: "name"
   *         }
   *     })
   */
  create(
    request: ElevenLabs.agents.McpServerRequestModel,
    requestOptions?: McpServersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.McpServerResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.agents.McpServerRequestModel,
    requestOptions?: McpServersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.McpServerResponseModel>> {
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
      .setPath('/v1/convai/mcp-servers')
      .setRequestSchema(mcpServerRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: mcpServerResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.McpServerResponseModel>(_request);
  }

  /**
   * Retrieve a specific MCP server configuration from the workspace.
   * @param {string} mcpServerId - ID of the MCP Server.
   * @param {McpServersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.McpServerResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mcpServers.get("mcpServerId")
   */
  get(
    mcpServerId: string,
    requestOptions?: McpServersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.McpServerResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(mcpServerId, requestOptions));
  }
  private async __get(
    mcpServerId: string,
    requestOptions?: McpServersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.McpServerResponseModel>> {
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
      .setPath('/v1/convai/mcp-servers/{mcp_server_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: mcpServerResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'mcp_server_id',
        value: mcpServerId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.McpServerResponseModel>(_request);
  }

  /**
   * Update the configuration settings for an MCP server.
   * @param {string} mcpServerId - ID of the MCP Server.
   * @param {ElevenLabs.agents.McpServerConfigUpdateRequestModel} request
   * @param {McpServersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.McpServerResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mcpServers.update("mcpServerId", {})
   */
  update(
    mcpServerId: string,
    request: ElevenLabs.agents.McpServerConfigUpdateRequestModel = {},
    requestOptions?: McpServersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.McpServerResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(mcpServerId, request, requestOptions));
  }
  private async __update(
    mcpServerId: string,
    request: ElevenLabs.agents.McpServerConfigUpdateRequestModel = {},
    requestOptions?: McpServersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.McpServerResponseModel>> {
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
      .setPath('/v1/convai/mcp-servers/{mcp_server_id}')
      .setRequestSchema(mcpServerConfigUpdateRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: mcpServerResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'mcp_server_id',
        value: mcpServerId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.McpServerResponseModel>(_request);
  }

  /**
   * Delete a specific MCP server configuration from the workspace.
   * @param {string} mcpServerId - ID of the MCP Server.
   * @param {McpServersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mcpServers.delete("mcpServerId")
   */
  delete(
    mcpServerId: string,
    requestOptions?: McpServersClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__delete(mcpServerId, requestOptions));
  }
  private async __delete(
    mcpServerId: string,
    requestOptions?: McpServersClient.RequestOptions,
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
      .setPath('/v1/convai/mcp-servers/{mcp_server_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'mcp_server_id',
        value: mcpServerId,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }
}
