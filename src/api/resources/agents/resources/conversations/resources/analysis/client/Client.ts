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
  GetConversationResponseModel,
  getConversationResponseModel,
} from '../../../../../../../types/GetConversationResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import {
  RunConversationEvaluationsRequest,
  runConversationEvaluationsRequestRequest,
} from '../types/RunConversationEvaluationsRequest';

export declare namespace AnalysisClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Analysis operations.
 * Provides methods to interact with Analysis-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AnalysisClient extends BaseService {
  protected runConfig?: Partial<BaseClientOptions>;

  protected runEvaluationConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for run.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRunConfig(config: Partial<BaseClientOptions>): this {
    this.runConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for runEvaluation.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRunEvaluationConfig(config: Partial<BaseClientOptions>): this {
    this.runEvaluationConfig = config;
    return this;
  }

  /**
   * Run the analysis for a conversation using the agent's current evaluation criteria and data collection settings.
   * @param {string} conversationId - ID of the conversation
   * @param {AnalysisClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetConversationResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.analysis.run("conversationId")
   */
  run(
    conversationId: string,
    requestOptions?: AnalysisClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetConversationResponseModel> {
    return HttpResponsePromise.fromPromise(this.__run(conversationId, requestOptions));
  }
  private async __run(
    conversationId: string,
    requestOptions?: AnalysisClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetConversationResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.runConfig, requestOptions);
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
      .setPath('/v1/convai/conversations/{conversation_id}/analysis/run')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getConversationResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_id',
        value: conversationId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetConversationResponseModel>(_request);
  }

  /**
   * Rerun a specific evaluation for a conversation.
   * @param {string} conversationId - ID of the conversation
   * @param {ElevenLabs.agents.conversations.RunConversationEvaluationsRequest} request
   * @param {AnalysisClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetConversationResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.analysis.runEvaluation("conversationId", {
   *         evaluationId: "evaluationId"
   *     })
   */
  runEvaluation(
    conversationId: string,
    request: ElevenLabs.agents.conversations.RunConversationEvaluationsRequest,
    requestOptions?: AnalysisClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetConversationResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__runEvaluation(conversationId, request, requestOptions),
    );
  }
  private async __runEvaluation(
    conversationId: string,
    request: ElevenLabs.agents.conversations.RunConversationEvaluationsRequest,
    requestOptions?: AnalysisClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetConversationResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.runEvaluationConfig, requestOptions);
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
      .setPath('/v1/convai/conversations/{conversation_id}/analysis/evaluations/run')
      .setRequestSchema(runConversationEvaluationsRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getConversationResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_id',
        value: conversationId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetConversationResponseModel>(_request);
  }
}
