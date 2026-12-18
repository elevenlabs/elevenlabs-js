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
  LlmUsageCalculatorRequestModel,
  llmUsageCalculatorRequestModelRequest,
} from '../types/LlmUsageCalculatorRequestModel';
import {
  LlmUsageCalculatorResponseModel,
  llmUsageCalculatorResponseModel,
} from '../../../../../types/LlmUsageCalculatorResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  LlmUsageCalculatorPublicRequestModel,
  llmUsageCalculatorPublicRequestModelRequest,
} from '../types/LlmUsageCalculatorPublicRequestModel';

export declare namespace LlmUsageClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for LlmUsage operations.
 * Provides methods to interact with LlmUsage-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class LlmUsageClient extends BaseService {
  protected calculateForAgentConfig?: Partial<BaseClientOptions>;

  protected calculateConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for calculateForAgent.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCalculateForAgentConfig(config: Partial<BaseClientOptions>): this {
    this.calculateForAgentConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for calculate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCalculateConfig(config: Partial<BaseClientOptions>): this {
    this.calculateConfig = config;
    return this;
  }

  /**
   * Calculates expected number of LLM tokens needed for the specified agent.
   * @param {string} agentId -
   * @param {ElevenLabs.agents.LlmUsageCalculatorRequestModel} request
   * @param {LlmUsageClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.LlmUsageCalculatorResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.llmUsage.calculateForAgent("agentId", {})
   */
  calculateForAgent(
    agentId: string,
    request: ElevenLabs.agents.LlmUsageCalculatorRequestModel = {},
    requestOptions?: LlmUsageClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.LlmUsageCalculatorResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__calculateForAgent(agentId, request, requestOptions),
    );
  }
  private async __calculateForAgent(
    agentId: string,
    request: ElevenLabs.agents.LlmUsageCalculatorRequestModel = {},
    requestOptions?: LlmUsageClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.LlmUsageCalculatorResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.calculateForAgentConfig, requestOptions);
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
      .setPath('/v1/convai/agent/{agent_id}/llm-usage/calculate')
      .setRequestSchema(llmUsageCalculatorRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: llmUsageCalculatorResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.LlmUsageCalculatorResponseModel>(_request);
  }

  /**
   * Returns a list of LLM models and the expected cost for using them based on the provided values.
   * @param {ElevenLabs.agents.LlmUsageCalculatorPublicRequestModel} request
   * @param {LlmUsageClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.LlmUsageCalculatorResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.llmUsage.calculate({
   *         promptLength: 1,
   *         numberOfPages: 1,
   *         ragEnabled: true
   *     })
   */
  calculate(
    request: ElevenLabs.agents.LlmUsageCalculatorPublicRequestModel,
    requestOptions?: LlmUsageClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.LlmUsageCalculatorResponseModel> {
    return HttpResponsePromise.fromPromise(this.__calculate(request, requestOptions));
  }
  private async __calculate(
    request: ElevenLabs.agents.LlmUsageCalculatorPublicRequestModel,
    requestOptions?: LlmUsageClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.LlmUsageCalculatorResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.calculateConfig, requestOptions);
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
      .setPath('/v1/convai/llm-usage/calculate')
      .setRequestSchema(llmUsageCalculatorPublicRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: llmUsageCalculatorResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.LlmUsageCalculatorResponseModel>(_request);
  }
}
