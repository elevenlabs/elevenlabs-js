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
  GetToolExecutionsPageResponseModel,
  getToolExecutionsPageResponseModel,
} from '../../../../../../../types/GetToolExecutionsPageResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { GetExecutionsRequest } from './requests';

export declare namespace ExecutionsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Executions operations.
 * Provides methods to interact with Executions-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ExecutionsClient extends BaseService {
  protected getConfig?: Partial<BaseClientOptions>;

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
   * Get paginated list of tool executions for a specific tool.
   * @param {string} toolId - ID of the requested tool.
   * @param {ElevenLabs.agents.tools.GetExecutionsRequest} request
   * @param {ExecutionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetToolExecutionsPageResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tools.executions.get("toolId")
   */
  get(
    toolId: string,
    request: ElevenLabs.agents.tools.GetExecutionsRequest = {},
    requestOptions?: ExecutionsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetToolExecutionsPageResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(toolId, request, requestOptions));
  }
  private async __get(
    toolId: string,
    request: ElevenLabs.agents.tools.GetExecutionsRequest = {},
    requestOptions?: ExecutionsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetToolExecutionsPageResponseModel>> {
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
      .setPath('/v1/convai/tools/{tool_id}/executions')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getToolExecutionsPageResponseModel,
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
        key: 'is_error',
        value: request.isError,
      })
      .addQueryParam({
        key: 'agent_id',
        value: request.agentId,
      })
      .addQueryParam({
        key: 'branch_id',
        value: request.branchId,
      })
      .addQueryParam({
        key: 'start_time',
        value: request.startTime,
      })
      .addQueryParam({
        key: 'end_time',
        value: request.endTime,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetToolExecutionsPageResponseModel>(_request);
  }
}
