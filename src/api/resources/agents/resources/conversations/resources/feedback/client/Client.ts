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
  ConversationFeedbackRequestModel,
  conversationFeedbackRequestModelRequest,
} from '../types/ConversationFeedbackRequestModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';

export declare namespace FeedbackClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Feedback operations.
 * Provides methods to interact with Feedback-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class FeedbackClient extends BaseService {
  protected createConfig?: Partial<BaseClientOptions>;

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
   * Send the feedback for the given conversation
   * @param {string} conversationId - The id of the conversation you're taking the action on.
   * @param {ElevenLabs.agents.conversations.ConversationFeedbackRequestModel} request
   * @param {FeedbackClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.feedback.create("21m00Tcm4TlvDq8ikWAM", {})
   */
  create(
    conversationId: string,
    request: ElevenLabs.agents.conversations.ConversationFeedbackRequestModel = {},
    requestOptions?: FeedbackClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__create(conversationId, request, requestOptions));
  }
  private async __create(
    conversationId: string,
    request: ElevenLabs.agents.conversations.ConversationFeedbackRequestModel = {},
    requestOptions?: FeedbackClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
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
      .setPath('/v1/convai/conversations/{conversation_id}/feedback')
      .setRequestSchema(conversationFeedbackRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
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
    return this.client.callWithRawResponse<unknown>(_request);
  }
}
