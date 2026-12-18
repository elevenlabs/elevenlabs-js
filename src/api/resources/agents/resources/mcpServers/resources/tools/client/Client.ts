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
  ListMcpToolsResponseModel,
  listMcpToolsResponseModel,
} from '../../../../../../../types/ListMcpToolsResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { ListToolsRequest } from './requests';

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
  protected listConfig?: Partial<BaseClientOptions>;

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
   * Retrieve all tools available for a specific MCP server configuration.
   * @param {string} mcpServerId - ID of the MCP Server.
   * @param {ElevenLabs.agents.mcpServers.ListToolsRequest} request
   * @param {ToolsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ListMcpToolsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.mcpServers.tools.list("mcpServerId")
   */
  list(
    mcpServerId: string,
    request: ElevenLabs.agents.mcpServers.ListToolsRequest = {},
    requestOptions?: ToolsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ListMcpToolsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(mcpServerId, request, requestOptions));
  }
  private async __list(
    mcpServerId: string,
    request: ElevenLabs.agents.mcpServers.ListToolsRequest = {},
    requestOptions?: ToolsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ListMcpToolsResponseModel>> {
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
      .setPath('/v1/convai/mcp-servers/{mcp_server_id}/tools')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: listMcpToolsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'mcp_server_id',
        value: mcpServerId,
      })
      .addQueryParam({
        key: 'environment',
        value: request.environment,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ListMcpToolsResponseModel>(_request);
  }
}
