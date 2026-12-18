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
  AssignConversationTagsRequestModel,
  assignConversationTagsRequestModelRequest,
} from '../types/AssignConversationTagsRequestModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import {
  GetConversationTagsPageResponseModel,
  getConversationTagsPageResponseModel,
} from '../../../../../../../types/GetConversationTagsPageResponseModel';
import { ListTagsRequest } from './requests';
import {
  CreateConversationTagRequestModel,
  createConversationTagRequestModelRequest,
} from '../types/CreateConversationTagRequestModel';
import {
  ConversationTagResponseModel,
  conversationTagResponseModel,
} from '../../../../../../../types/ConversationTagResponseModel';
import {
  PatchConversationTagRequestModel,
  patchConversationTagRequestModelRequest,
} from '../types/PatchConversationTagRequestModel';

export declare namespace TagsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Tags operations.
 * Provides methods to interact with Tags-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TagsClient extends BaseService {
  protected assignConfig?: Partial<BaseClientOptions>;

  protected unassignConfig?: Partial<BaseClientOptions>;

  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for assign.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAssignConfig(config: Partial<BaseClientOptions>): this {
    this.assignConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for unassign.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUnassignConfig(config: Partial<BaseClientOptions>): this {
    this.unassignConfig = config;
    return this;
  }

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
   * Sets method-level configuration for create.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateConfig(config: Partial<BaseClientOptions>): this {
    this.createConfig = config;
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
   * Sets method-level configuration for update.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.updateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Assign one or more conversation tags to a conversation. Tags that are already assigned are ignored. Tags must belong to the same workspace.
   * @param {string} conversationId -
   * @param {ElevenLabs.agents.conversations.AssignConversationTagsRequestModel} request
   * @param {TagsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.tags.assign("conversationId", {
   *         tagIds: ["tagIds"]
   *     })
   */
  assign(
    conversationId: string,
    request: ElevenLabs.agents.conversations.AssignConversationTagsRequestModel,
    requestOptions?: TagsClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__assign(conversationId, request, requestOptions));
  }
  private async __assign(
    conversationId: string,
    request: ElevenLabs.agents.conversations.AssignConversationTagsRequestModel,
    requestOptions?: TagsClient.RequestOptions,
  ): Promise<WithRawResponse<void>> {
    const resolvedConfig = this.getResolvedConfig(this.assignConfig, requestOptions);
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
      .setPath('/v1/convai/conversations/{conversation_id}/tags')
      .setRequestSchema(assignConversationTagsRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 204,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_id',
        value: conversationId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }

  /**
   * Remove a single conversation tag from a conversation.
   * @param {string} conversationId -
   * @param {string} tagId -
   * @param {TagsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.tags.unassign("conversationId", "tagId")
   */
  unassign(
    conversationId: string,
    tagId: string,
    requestOptions?: TagsClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__unassign(conversationId, tagId, requestOptions));
  }
  private async __unassign(
    conversationId: string,
    tagId: string,
    requestOptions?: TagsClient.RequestOptions,
  ): Promise<WithRawResponse<void>> {
    const resolvedConfig = this.getResolvedConfig(this.unassignConfig, requestOptions);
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
      .setPath('/v1/convai/conversations/{conversation_id}/tags/{tag_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 204,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_id',
        value: conversationId,
      })
      .addPathParam({
        key: 'tag_id',
        value: tagId,
      })
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }

  /**
   * List conversation tags for the workspace, ordered by most recently created first.
   * @param {ElevenLabs.agents.conversations.ListTagsRequest} request
   * @param {TagsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetConversationTagsPageResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.tags.list()
   */
  list(
    request: ElevenLabs.agents.conversations.ListTagsRequest = {},
    requestOptions?: TagsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetConversationTagsPageResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.agents.conversations.ListTagsRequest = {},
    requestOptions?: TagsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetConversationTagsPageResponseModel>> {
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
      .setPath('/v1/convai/tags')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getConversationTagsPageResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetConversationTagsPageResponseModel>(
      _request,
    );
  }

  /**
   * Create a new conversation tag for the workspace.
   * @param {ElevenLabs.agents.conversations.CreateConversationTagRequestModel} request
   * @param {TagsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ConversationTagResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.tags.create({
   *         title: "title"
   *     })
   */
  create(
    request: ElevenLabs.agents.conversations.CreateConversationTagRequestModel,
    requestOptions?: TagsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ConversationTagResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.agents.conversations.CreateConversationTagRequestModel,
    requestOptions?: TagsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ConversationTagResponseModel>> {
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
      .setPath('/v1/convai/tags')
      .setRequestSchema(createConversationTagRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: conversationTagResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ConversationTagResponseModel>(_request);
  }

  /**
   * Get a conversation tag by ID.
   * @param {string} tagId -
   * @param {TagsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ConversationTagResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.tags.get("tagId")
   */
  get(
    tagId: string,
    requestOptions?: TagsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ConversationTagResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(tagId, requestOptions));
  }
  private async __get(
    tagId: string,
    requestOptions?: TagsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ConversationTagResponseModel>> {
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
      .setPath('/v1/convai/tags/{tag_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: conversationTagResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'tag_id',
        value: tagId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ConversationTagResponseModel>(_request);
  }

  /**
   * Update a conversation tag's title and/or description. Restricted to the tag owner or a workspace admin.
   * @param {string} tagId -
   * @param {ElevenLabs.agents.conversations.PatchConversationTagRequestModel} request
   * @param {TagsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ConversationTagResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.tags.update("tagId", {})
   */
  update(
    tagId: string,
    request: ElevenLabs.agents.conversations.PatchConversationTagRequestModel = {},
    requestOptions?: TagsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ConversationTagResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(tagId, request, requestOptions));
  }
  private async __update(
    tagId: string,
    request: ElevenLabs.agents.conversations.PatchConversationTagRequestModel = {},
    requestOptions?: TagsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ConversationTagResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.updateConfig, requestOptions);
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
      .setPath('/v1/convai/tags/{tag_id}')
      .setRequestSchema(patchConversationTagRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: conversationTagResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'tag_id',
        value: tagId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ConversationTagResponseModel>(_request);
  }

  /**
   * Delete a conversation tag. Restricted to the tag owner or a workspace admin.
   * @param {string} tagId -
   * @param {TagsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.tags.delete("tagId")
   */
  delete(tagId: string, requestOptions?: TagsClient.RequestOptions): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__delete(tagId, requestOptions));
  }
  private async __delete(
    tagId: string,
    requestOptions?: TagsClient.RequestOptions,
  ): Promise<WithRawResponse<void>> {
    const resolvedConfig = this.getResolvedConfig(this.deleteConfig, requestOptions);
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
      .setPath('/v1/convai/tags/{tag_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 204,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'tag_id',
        value: tagId,
      })
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }
}
