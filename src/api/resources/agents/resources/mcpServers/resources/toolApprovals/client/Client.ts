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
  McpToolAddApprovalRequestModel,
  mcpToolAddApprovalRequestModelRequest,
} from '../types/McpToolAddApprovalRequestModel';
import {
  McpServerResponseModel,
  mcpServerResponseModel,
} from '../../../../../../../types/McpServerResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';

export declare namespace ToolApprovalsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for ToolApprovals operations.
 * Provides methods to interact with ToolApprovals-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ToolApprovalsClient extends BaseService {
  protected createConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Add approval for a specific MCP tool when using per-tool approval mode.
   * @param {string} mcpServerId - ID of the MCP Server.
   * @param {ElevenLabs.agents.mcpServers.McpToolAddApprovalRequestModel} request
   * @param {ToolApprovalsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.McpServerResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mcpServers.toolApprovals.create("mcpServerId", {
   *         toolName: "toolName",
   *         toolDescription: "toolDescription"
   *     })
   */
  create(
    mcpServerId: string,
    request: ElevenLabs.agents.mcpServers.McpToolAddApprovalRequestModel,
    requestOptions?: ToolApprovalsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.McpServerResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(mcpServerId, request, requestOptions));
  }
  private async __create(
    mcpServerId: string,
    request: ElevenLabs.agents.mcpServers.McpToolAddApprovalRequestModel,
    requestOptions?: ToolApprovalsClient.RequestOptions,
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
      .setPath('/v1/convai/mcp-servers/{mcp_server_id}/tool-approvals')
      .setRequestSchema(mcpToolAddApprovalRequestModelRequest)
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
   * Remove approval for a specific MCP tool when using per-tool approval mode.
   * @param {string} mcpServerId - ID of the MCP Server.
   * @param {string} toolName - Name of the MCP tool to remove approval for.
   * @param {ToolApprovalsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.McpServerResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mcpServers.toolApprovals.delete("mcpServerId", "toolName")
   */
  delete(
    mcpServerId: string,
    toolName: string,
    requestOptions?: ToolApprovalsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.McpServerResponseModel> {
    return HttpResponsePromise.fromPromise(this.__delete(mcpServerId, toolName, requestOptions));
  }
  private async __delete(
    mcpServerId: string,
    toolName: string,
    requestOptions?: ToolApprovalsClient.RequestOptions,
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
      .setPath('/v1/convai/mcp-servers/{mcp_server_id}/tool-approvals/{tool_name}')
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
