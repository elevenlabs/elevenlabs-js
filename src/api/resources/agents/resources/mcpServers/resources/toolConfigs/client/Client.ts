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
import { mcpToolConfigOverrideCreateRequestModelRequest } from '../types/McpToolConfigOverrideCreateRequestModel';
import {
  McpServerResponseModel,
  mcpServerResponseModel,
} from '../../../../../../../types/McpServerResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import {
  McpToolConfigOverrideCreateRequestModel,
  McpToolConfigOverrideUpdateRequestModel,
} from './requests';
import {
  McpToolConfigOverrideOutput,
  mcpToolConfigOverrideOutput,
} from '../../../../../../../types/McpToolConfigOverrideOutput';
import { mcpToolConfigOverrideUpdateRequestModelRequest } from '../types/McpToolConfigOverrideUpdateRequestModel';

export declare namespace ToolConfigsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for ToolConfigs operations.
 * Provides methods to interact with ToolConfigs-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ToolConfigsClient extends BaseService {
  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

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
   * Create configuration overrides for a specific MCP tool.
   * @param {string} mcpServerId - ID of the MCP Server.
   * @param {ElevenLabs.agents.mcpServers.McpToolConfigOverrideCreateRequestModel} request
   * @param {ToolConfigsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.McpServerResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.ConflictError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mcpServers.toolConfigs.create("mcpServerId", {
   *         toolName: "toolName"
   *     })
   */
  create(
    mcpServerId: string,
    request: ElevenLabs.agents.mcpServers.McpToolConfigOverrideCreateRequestModel,
    requestOptions?: ToolConfigsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.McpServerResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(mcpServerId, request, requestOptions));
  }
  private async __create(
    mcpServerId: string,
    request: ElevenLabs.agents.mcpServers.McpToolConfigOverrideCreateRequestModel,
    requestOptions?: ToolConfigsClient.RequestOptions,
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
      .setPath('/v1/convai/mcp-servers/{mcp_server_id}/tool-configs')
      .setRequestSchema(mcpToolConfigOverrideCreateRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: mcpServerResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([409, 422])
      .addPathParam({
        key: 'mcp_server_id',
        value: mcpServerId,
      })
      .addQueryParam({
        key: 'environment',
        value: request.environment,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        forcePreToolSpeech: request.forcePreToolSpeech,
        preToolSpeech: request.preToolSpeech,
        disableInterruptions: request.disableInterruptions,
        interruptionMode: request.interruptionMode,
        toolCallSound: request.toolCallSound,
        toolCallSoundBehavior: request.toolCallSoundBehavior,
        executionMode: request.executionMode,
        largeResultHandling: request.largeResultHandling,
        responseTimeoutSecs: request.responseTimeoutSecs,
        assignments: request.assignments,
        inputOverrides: request.inputOverrides,
        responseMocks: request.responseMocks,
        toolName: request.toolName,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.McpServerResponseModel>(_request);
  }

  /**
   * Retrieve configuration overrides for a specific MCP tool.
   * @param {string} mcpServerId - ID of the MCP Server.
   * @param {string} toolName - Name of the MCP tool to retrieve config overrides for.
   * @param {ToolConfigsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.McpToolConfigOverrideOutput>} - Successful Response
   *
   * @throws {@link ElevenLabs.NotFoundError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mcpServers.toolConfigs.get("mcpServerId", "toolName")
   */
  get(
    mcpServerId: string,
    toolName: string,
    requestOptions?: ToolConfigsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.McpToolConfigOverrideOutput> {
    return HttpResponsePromise.fromPromise(this.__get(mcpServerId, toolName, requestOptions));
  }
  private async __get(
    mcpServerId: string,
    toolName: string,
    requestOptions?: ToolConfigsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.McpToolConfigOverrideOutput>> {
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
      .setPath('/v1/convai/mcp-servers/{mcp_server_id}/tool-configs/{tool_name}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: mcpToolConfigOverrideOutput,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([404, 422])
      .addPathParam({
        key: 'mcp_server_id',
        value: mcpServerId,
      })
      .addPathParam({
        key: 'tool_name',
        value: toolName,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.McpToolConfigOverrideOutput>(_request);
  }

  /**
   * Update configuration overrides for a specific MCP tool.
   * @param {string} mcpServerId - ID of the MCP Server.
   * @param {string} toolName - Name of the MCP tool to update config overrides for.
   * @param {ElevenLabs.agents.mcpServers.McpToolConfigOverrideUpdateRequestModel} request
   * @param {ToolConfigsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.McpServerResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.NotFoundError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mcpServers.toolConfigs.update("mcpServerId", "toolName")
   */
  update(
    mcpServerId: string,
    toolName: string,
    request: ElevenLabs.agents.mcpServers.McpToolConfigOverrideUpdateRequestModel = {},
    requestOptions?: ToolConfigsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.McpServerResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__update(mcpServerId, toolName, request, requestOptions),
    );
  }
  private async __update(
    mcpServerId: string,
    toolName: string,
    request: ElevenLabs.agents.mcpServers.McpToolConfigOverrideUpdateRequestModel = {},
    requestOptions?: ToolConfigsClient.RequestOptions,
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
      .setPath('/v1/convai/mcp-servers/{mcp_server_id}/tool-configs/{tool_name}')
      .setRequestSchema(mcpToolConfigOverrideUpdateRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: mcpServerResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([404, 422])
      .addPathParam({
        key: 'mcp_server_id',
        value: mcpServerId,
      })
      .addPathParam({
        key: 'tool_name',
        value: toolName,
      })
      .addQueryParam({
        key: 'environment',
        value: request.environment,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        forcePreToolSpeech: request.forcePreToolSpeech,
        preToolSpeech: request.preToolSpeech,
        disableInterruptions: request.disableInterruptions,
        interruptionMode: request.interruptionMode,
        toolCallSound: request.toolCallSound,
        toolCallSoundBehavior: request.toolCallSoundBehavior,
        executionMode: request.executionMode,
        largeResultHandling: request.largeResultHandling,
        responseTimeoutSecs: request.responseTimeoutSecs,
        assignments: request.assignments,
        inputOverrides: request.inputOverrides,
        responseMocks: request.responseMocks,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.McpServerResponseModel>(_request);
  }

  /**
   * Remove configuration overrides for a specific MCP tool.
   * @param {string} mcpServerId - ID of the MCP Server.
   * @param {string} toolName - Name of the MCP tool to remove config overrides for.
   * @param {ToolConfigsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.McpServerResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mcpServers.toolConfigs.delete("mcpServerId", "toolName")
   */
  delete(
    mcpServerId: string,
    toolName: string,
    requestOptions?: ToolConfigsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.McpServerResponseModel> {
    return HttpResponsePromise.fromPromise(this.__delete(mcpServerId, toolName, requestOptions));
  }
  private async __delete(
    mcpServerId: string,
    toolName: string,
    requestOptions?: ToolConfigsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.McpServerResponseModel>> {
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
      .setPath('/v1/convai/mcp-servers/{mcp_server_id}/tool-configs/{tool_name}')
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
      .addPathParam({
        key: 'tool_name',
        value: toolName,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.McpServerResponseModel>(_request);
  }
}
