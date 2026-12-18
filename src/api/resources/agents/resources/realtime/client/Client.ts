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
  RealtimeConversationGroupsResponseModel,
  realtimeConversationGroupsResponseModel,
} from '../../../../../types/RealtimeConversationGroupsResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListConversationGroupsRealtimeRequest } from './requests';
import {
  CreateRealtimeConversationGroupRequestModel,
  createRealtimeConversationGroupRequestModelRequest,
} from '../types/CreateRealtimeConversationGroupRequestModel';
import {
  RealtimeConversationGroupResponseModel,
  realtimeConversationGroupResponseModel,
} from '../../../../../types/RealtimeConversationGroupResponseModel';
import {
  UpdateRealtimeConversationGroupRequestModel,
  updateRealtimeConversationGroupRequestModelRequest,
} from '../types/UpdateRealtimeConversationGroupRequestModel';
import {
  SetConversationGroupRequestModel,
  setConversationGroupRequestModelRequest,
} from '../types/SetConversationGroupRequestModel';
import {
  CreateClientSecretRequest,
  createClientSecretRequestRequest,
} from '../../../../../types/CreateClientSecretRequest';
import {
  ClientSecretResponse,
  clientSecretResponse,
} from '../../../../../types/ClientSecretResponse';

export declare namespace RealtimeClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Realtime operations.
 * Provides methods to interact with Realtime-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class RealtimeClient extends BaseService {
  protected listConversationGroupsConfig?: Partial<BaseClientOptions>;

  protected createConversationGroupConfig?: Partial<BaseClientOptions>;

  protected getConversationGroupConfig?: Partial<BaseClientOptions>;

  protected updateConversationGroupConfig?: Partial<BaseClientOptions>;

  protected deleteConversationGroupConfig?: Partial<BaseClientOptions>;

  protected setConversationGroupConfig?: Partial<BaseClientOptions>;

  protected clearConversationGroupConfig?: Partial<BaseClientOptions>;

  protected createClientSecretConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for listConversationGroups.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListConversationGroupsConfig(config: Partial<BaseClientOptions>): this {
    this.listConversationGroupsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for createConversationGroup.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateConversationGroupConfig(config: Partial<BaseClientOptions>): this {
    this.createConversationGroupConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getConversationGroup.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetConversationGroupConfig(config: Partial<BaseClientOptions>): this {
    this.getConversationGroupConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for updateConversationGroup.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateConversationGroupConfig(config: Partial<BaseClientOptions>): this {
    this.updateConversationGroupConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for deleteConversationGroup.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConversationGroupConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConversationGroupConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for setConversationGroup.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSetConversationGroupConfig(config: Partial<BaseClientOptions>): this {
    this.setConversationGroupConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for clearConversationGroup.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setClearConversationGroupConfig(config: Partial<BaseClientOptions>): this {
    this.clearConversationGroupConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for createClientSecret.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateClientSecretConfig(config: Partial<BaseClientOptions>): this {
    this.createClientSecretConfig = config;
    return this;
  }

  /**
   * List the realtime conversation groups the current user can view.
   * @param {ElevenLabs.agents.ListConversationGroupsRealtimeRequest} request
   * @param {RealtimeClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.RealtimeConversationGroupsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.realtime.listConversationGroups()
   */
  listConversationGroups(
    request: ElevenLabs.agents.ListConversationGroupsRealtimeRequest = {},
    requestOptions?: RealtimeClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.RealtimeConversationGroupsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__listConversationGroups(request, requestOptions));
  }
  private async __listConversationGroups(
    request: ElevenLabs.agents.ListConversationGroupsRealtimeRequest = {},
    requestOptions?: RealtimeClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.RealtimeConversationGroupsResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(
      this.listConversationGroupsConfig,
      requestOptions,
    );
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
      .setPath('/v1/convai/realtime/conversation-groups')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: realtimeConversationGroupsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.RealtimeConversationGroupsResponseModel>(
      _request,
    );
  }

  /**
   * Create a realtime conversation group owned by the current user.
   * @param {ElevenLabs.agents.CreateRealtimeConversationGroupRequestModel} request
   * @param {RealtimeClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.RealtimeConversationGroupResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.realtime.createConversationGroup({
   *         title: "title"
   *     })
   */
  createConversationGroup(
    request: ElevenLabs.agents.CreateRealtimeConversationGroupRequestModel,
    requestOptions?: RealtimeClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.RealtimeConversationGroupResponseModel> {
    return HttpResponsePromise.fromPromise(this.__createConversationGroup(request, requestOptions));
  }
  private async __createConversationGroup(
    request: ElevenLabs.agents.CreateRealtimeConversationGroupRequestModel,
    requestOptions?: RealtimeClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.RealtimeConversationGroupResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(
      this.createConversationGroupConfig,
      requestOptions,
    );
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
      .setPath('/v1/convai/realtime/conversation-groups')
      .setRequestSchema(createRealtimeConversationGroupRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: realtimeConversationGroupResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.RealtimeConversationGroupResponseModel>(
      _request,
    );
  }

  /**
   * Get a realtime conversation group by id.
   * @param {string} conversationGroupId - The id of a realtime conversation group.
   * @param {RealtimeClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.RealtimeConversationGroupResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.realtime.getConversationGroup("conversationGroupId")
   */
  getConversationGroup(
    conversationGroupId: string,
    requestOptions?: RealtimeClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.RealtimeConversationGroupResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__getConversationGroup(conversationGroupId, requestOptions),
    );
  }
  private async __getConversationGroup(
    conversationGroupId: string,
    requestOptions?: RealtimeClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.RealtimeConversationGroupResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getConversationGroupConfig, requestOptions);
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
      .setPath('/v1/convai/realtime/conversation-groups/{conversation_group_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: realtimeConversationGroupResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_group_id',
        value: conversationGroupId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.RealtimeConversationGroupResponseModel>(
      _request,
    );
  }

  /**
   * Rename or re-describe a realtime conversation group.
   * @param {string} conversationGroupId - The id of a realtime conversation group.
   * @param {ElevenLabs.agents.UpdateRealtimeConversationGroupRequestModel} request
   * @param {RealtimeClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.RealtimeConversationGroupResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.realtime.updateConversationGroup("conversationGroupId", {})
   */
  updateConversationGroup(
    conversationGroupId: string,
    request: ElevenLabs.agents.UpdateRealtimeConversationGroupRequestModel = {},
    requestOptions?: RealtimeClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.RealtimeConversationGroupResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__updateConversationGroup(conversationGroupId, request, requestOptions),
    );
  }
  private async __updateConversationGroup(
    conversationGroupId: string,
    request: ElevenLabs.agents.UpdateRealtimeConversationGroupRequestModel = {},
    requestOptions?: RealtimeClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.RealtimeConversationGroupResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(
      this.updateConversationGroupConfig,
      requestOptions,
    );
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
      .setMethod('PATCH')
      .setPath('/v1/convai/realtime/conversation-groups/{conversation_group_id}')
      .setRequestSchema(updateRealtimeConversationGroupRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: realtimeConversationGroupResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_group_id',
        value: conversationGroupId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.RealtimeConversationGroupResponseModel>(
      _request,
    );
  }

  /**
   * Delete a realtime conversation group. Every conversation in it becomes ungrouped, so access granted through the group is revoked.
   * @param {string} conversationGroupId - The id of a realtime conversation group.
   * @param {RealtimeClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.realtime.deleteConversationGroup("conversationGroupId")
   */
  deleteConversationGroup(
    conversationGroupId: string,
    requestOptions?: RealtimeClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(
      this.__deleteConversationGroup(conversationGroupId, requestOptions),
    );
  }
  private async __deleteConversationGroup(
    conversationGroupId: string,
    requestOptions?: RealtimeClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
    const resolvedConfig = this.getResolvedConfig(
      this.deleteConversationGroupConfig,
      requestOptions,
    );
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
      .setPath('/v1/convai/realtime/conversation-groups/{conversation_group_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_group_id',
        value: conversationGroupId,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }

  /**
   * Place a realtime conversation in a conversation group, moving it out of its current group if it has one.
   * @param {string} conversationId - The id of a realtime conversation.
   * @param {ElevenLabs.agents.SetConversationGroupRequestModel} request
   * @param {RealtimeClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.realtime.setConversationGroup("conversationId", {
   *         conversationGroupId: "conversationGroupId"
   *     })
   */
  setConversationGroup(
    conversationId: string,
    request: ElevenLabs.agents.SetConversationGroupRequestModel,
    requestOptions?: RealtimeClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(
      this.__setConversationGroup(conversationId, request, requestOptions),
    );
  }
  private async __setConversationGroup(
    conversationId: string,
    request: ElevenLabs.agents.SetConversationGroupRequestModel,
    requestOptions?: RealtimeClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
    const resolvedConfig = this.getResolvedConfig(this.setConversationGroupConfig, requestOptions);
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
      .setMethod('PUT')
      .setPath('/v1/convai/realtime/conversations/{conversation_id}/conversation-group')
      .setRequestSchema(setConversationGroupRequestModelRequest)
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

  /**
   * Remove a realtime conversation from its conversation group.
   * @param {string} conversationId - The id of a realtime conversation.
   * @param {RealtimeClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.realtime.clearConversationGroup("conversationId")
   */
  clearConversationGroup(
    conversationId: string,
    requestOptions?: RealtimeClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(
      this.__clearConversationGroup(conversationId, requestOptions),
    );
  }
  private async __clearConversationGroup(
    conversationId: string,
    requestOptions?: RealtimeClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
    const resolvedConfig = this.getResolvedConfig(
      this.clearConversationGroupConfig,
      requestOptions,
    );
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
      .setPath('/v1/convai/realtime/conversations/{conversation_id}/conversation-group')
      .setRequestSchema(core.serialization.unknown())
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
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }

  /**
   * Create an ephemeral client secret for authenticating browser-based Realtime API sessions.
   * @param {ElevenLabs.CreateClientSecretRequest} request
   * @param {RealtimeClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ClientSecretResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.realtime.createClientSecret({})
   */
  createClientSecret(
    request?: ElevenLabs.CreateClientSecretRequest,
    requestOptions?: RealtimeClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ClientSecretResponse> {
    return HttpResponsePromise.fromPromise(this.__createClientSecret(request, requestOptions));
  }
  private async __createClientSecret(
    request?: ElevenLabs.CreateClientSecretRequest,
    requestOptions?: RealtimeClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ClientSecretResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.createClientSecretConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'xi-api-key': resolvedConfig.apiKey ?? process.env?.['ELEVENLABS_API_KEY'],
      ...resolvedConfig.headers,
    });
    const _request = await (async () => {
      let _requestBuilder = new RequestBuilder()
        .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
        .setBaseUrl(resolvedBaseUrl)
        .setMethod('POST')
        .setPath('/v1/convai/realtime/client_secrets')
        .setRequestSchema(createClientSecretRequestRequest)
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: clientSecretResponse,
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([422]);
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.ClientSecretResponse>(_request);
  }
}
