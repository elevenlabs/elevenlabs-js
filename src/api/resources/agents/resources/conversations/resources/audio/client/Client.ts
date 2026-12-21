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
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';

export declare namespace AudioClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Audio operations.
 * Provides methods to interact with Audio-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AudioClient extends BaseService {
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
   * Get the audio recording of a particular conversation
   * @param {string} conversationId - The id of the conversation you're taking the action on.
   * @param {AudioClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.audio.get("21m00Tcm4TlvDq8ikWAM")
   */
  get(
    conversationId: string,
    requestOptions?: AudioClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__get(conversationId, requestOptions));
  }
  private async __get(
    conversationId: string,
    requestOptions?: AudioClient.RequestOptions,
  ): Promise<WithRawResponse<ReadableStream<Uint8Array>>> {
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
      .setPath('/v1/convai/conversations/{conversation_id}/audio')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Binary,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_id',
        value: conversationId,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }
}
