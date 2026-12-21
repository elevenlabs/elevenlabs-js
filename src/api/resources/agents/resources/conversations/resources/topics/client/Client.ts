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
  GetAgentTopicsResponseModel,
  getAgentTopicsResponseModel,
} from '../../../../../../../types/GetAgentTopicsResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { GetTopicsRequest } from './requests';

export declare namespace TopicsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Topics operations.
 * Provides methods to interact with Topics-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TopicsClient extends BaseService {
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
   * Returns the latest topic discovery run results for a given agent.
   * @param {string} agentId - ID of the agent
   * @param {ElevenLabs.agents.conversations.GetTopicsRequest} request
   * @param {TopicsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetAgentTopicsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.topics.get("agentId")
   */
  get(
    agentId: string,
    request: ElevenLabs.agents.conversations.GetTopicsRequest = {},
    requestOptions?: TopicsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetAgentTopicsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(agentId, request, requestOptions));
  }
  private async __get(
    agentId: string,
    request: ElevenLabs.agents.conversations.GetTopicsRequest = {},
    requestOptions?: TopicsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetAgentTopicsResponseModel>> {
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
      .setPath('/v1/convai/agents/{agent_id}/topics')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getAgentTopicsResponseModel,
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
        key: 'sort_by',
        value: request.sortBy,
      })
      .addQueryParam({
        key: 'sort_direction',
        value: request.sortDirection,
      })
      .addQueryParam({
        key: 'from_unix_secs',
        value: request.fromUnixSecs,
      })
      .addQueryParam({
        key: 'to_unix_secs',
        value: request.toUnixSecs,
      })
      .addQueryParam({
        key: 'include_evaluation_criteria',
        value: request.includeEvaluationCriteria,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetAgentTopicsResponseModel>(_request);
  }
}
