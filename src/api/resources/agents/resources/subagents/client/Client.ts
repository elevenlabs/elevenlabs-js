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
  GetAgentSubagentDependentsResponseModel,
  getAgentSubagentDependentsResponseModel,
} from '../../../../../types/GetAgentSubagentDependentsResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { GetDependentsSubagentsRequest } from './requests';

export declare namespace SubagentsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Subagents operations.
 * Provides methods to interact with Subagents-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SubagentsClient extends BaseService {
  protected getDependentsConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for getDependents.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetDependentsConfig(config: Partial<BaseClientOptions>): this {
    this.getDependentsConfig = config;
    return this;
  }

  /**
   * Get a list of agents that use this agent as a subagent.
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {ElevenLabs.agents.GetDependentsSubagentsRequest} request
   * @param {SubagentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetAgentSubagentDependentsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.subagents.getDependents("agent_3701k3ttaq12ewp8b7qv5rfyszkz")
   */
  getDependents(
    agentId: string,
    request: ElevenLabs.agents.GetDependentsSubagentsRequest = {},
    requestOptions?: SubagentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetAgentSubagentDependentsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__getDependents(agentId, request, requestOptions));
  }
  private async __getDependents(
    agentId: string,
    request: ElevenLabs.agents.GetDependentsSubagentsRequest = {},
    requestOptions?: SubagentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetAgentSubagentDependentsResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getDependentsConfig, requestOptions);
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
      .setPath('/v1/convai/agents/{agent_id}/subagent-dependents')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getAgentSubagentDependentsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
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
    return this.client.callWithRawResponse<ElevenLabs.GetAgentSubagentDependentsResponseModel>(
      _request,
    );
  }
}
