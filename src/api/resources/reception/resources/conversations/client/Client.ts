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
  ReceptionConversationsPage,
  receptionConversationsPage,
} from '../../../../../types/ReceptionConversationsPage';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  GetConversationsRequest,
  GetRecordingConversationsRequest,
  ListConversationsRequest,
} from './requests';
import {
  ReceptionConversationDetail,
  receptionConversationDetail,
} from '../../../../../types/ReceptionConversationDetail';

export declare namespace ConversationsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Conversations operations.
 * Provides methods to interact with Conversations-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ConversationsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected getRecordingConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for get.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetConfig(config: Partial<BaseClientOptions>): this {
    this.getConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getRecording.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetRecordingConfig(config: Partial<BaseClientOptions>): this {
    this.getRecordingConfig = config;
    return this;
  }

  /**
   * Page through the workspace's receptionist conversations, newest first.
   * @param {ElevenLabs.reception.ListConversationsRequest} request
   * @param {ConversationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionConversationsPage>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.conversations.list({
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  list(
    request: ElevenLabs.reception.ListConversationsRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionConversationsPage> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.reception.ListConversationsRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionConversationsPage>> {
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
      .setPath('/v1/reception/conversations')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionConversationsPage,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'agent_id',
        value: request.agentId,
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
        key: 'call_start_after_unix',
        value: request.callStartAfterUnix,
      })
      .addQueryParam({
        key: 'call_start_before_unix',
        value: request.callStartBeforeUnix,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionConversationsPage>(_request);
  }

  /**
   * Read one conversation with its transcript, and the messages and knowledge gaps it left.
   * @param {string} conversationId - ID of the conversation.
   * @param {ElevenLabs.reception.GetConversationsRequest} request
   * @param {ConversationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionConversationDetail>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.conversations.get("conversationId", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  get(
    conversationId: string,
    request: ElevenLabs.reception.GetConversationsRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionConversationDetail> {
    return HttpResponsePromise.fromPromise(this.__get(conversationId, request, requestOptions));
  }
  private async __get(
    conversationId: string,
    request: ElevenLabs.reception.GetConversationsRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionConversationDetail>> {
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
      .setPath('/v1/reception/conversations/{conversation_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionConversationDetail,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_id',
        value: conversationId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionConversationDetail>(_request);
  }

  /**
   * Stream the conversation's recording.
   * @param {string} conversationId - ID of the conversation.
   * @param {ElevenLabs.reception.GetRecordingConversationsRequest} request
   * @param {ConversationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.conversations.getRecording("conversationId", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  getRecording(
    conversationId: string,
    request: ElevenLabs.reception.GetRecordingConversationsRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(
      this.__getRecording(conversationId, request, requestOptions),
    );
  }
  private async __getRecording(
    conversationId: string,
    request: ElevenLabs.reception.GetRecordingConversationsRequest,
    requestOptions?: ConversationsClient.RequestOptions,
  ): Promise<WithRawResponse<ReadableStream<Uint8Array>>> {
    const resolvedConfig = this.getResolvedConfig(this.getRecordingConfig, requestOptions);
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
      .setPath('/v1/reception/conversations/{conversation_id}/recording')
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
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }
}
