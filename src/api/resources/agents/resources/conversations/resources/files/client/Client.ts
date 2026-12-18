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
import {
  ConvAiFileUploadResponseModel,
  convAiFileUploadResponseModel,
} from '../../../../../../../types/ConvAiFileUploadResponseModel';
import {
  BodyUploadFileV1ConvaiConversationsConversationIdFilesPost,
  bodyUploadFileV1ConvaiConversationsConversationIdFilesPostRequest,
} from '../types/BodyUploadFileV1ConvaiConversationsConversationIdFilesPost';

export declare namespace FilesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Files operations.
 * Provides methods to interact with Files-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class FilesClient extends BaseService {
  protected getConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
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
   * Download a file the user attached to a conversation, including while the conversation is still active.
   * @param {string} conversationId - The id of the conversation you're taking the action on.
   * @param {string} fileId - The file ID returned when it was uploaded.
   * @param {FilesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.files.get("21m00Tcm4TlvDq8ikWAM", "fileId")
   */
  get(
    conversationId: string,
    fileId: string,
    requestOptions?: FilesClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__get(conversationId, fileId, requestOptions));
  }
  private async __get(
    conversationId: string,
    fileId: string,
    requestOptions?: FilesClient.RequestOptions,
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
      .setPath('/v1/convai/conversations/{conversation_id}/files/{file_id}')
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
      .addPathParam({
        key: 'file_id',
        value: fileId,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }

  /**
   * Remove a file upload from a conversation. Only possible if the file hasn't already been used in the conversation.
   * @param {string} conversationId -
   * @param {string} fileId -
   * @param {FilesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ConvAiFileUploadResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.files.delete("conversationId", "fileId")
   */
  delete(
    conversationId: string,
    fileId: string,
    requestOptions?: FilesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ConvAiFileUploadResponseModel> {
    return HttpResponsePromise.fromPromise(this.__delete(conversationId, fileId, requestOptions));
  }
  private async __delete(
    conversationId: string,
    fileId: string,
    requestOptions?: FilesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ConvAiFileUploadResponseModel>> {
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
      .setPath('/v1/convai/conversations/{conversation_id}/files/{file_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: convAiFileUploadResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_id',
        value: conversationId,
      })
      .addPathParam({
        key: 'file_id',
        value: fileId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ConvAiFileUploadResponseModel>(_request);
  }

  /**
   * Upload an image, PDF, or text file for a conversation. Returns a unique file ID that can be used to reference the file in the conversation.
   * @param {string} conversationId -
   * @param {ElevenLabs.agents.conversations.BodyUploadFileV1ConvaiConversationsConversationIdFilesPost} request
   * @param {FilesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ConvAiFileUploadResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.files.create("conversationId", {
   *         file: fs.createReadStream("/path/to/your/file")
   *     })
   */
  create(
    conversationId: string,
    request: ElevenLabs.agents.conversations.BodyUploadFileV1ConvaiConversationsConversationIdFilesPost,
    requestOptions?: FilesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ConvAiFileUploadResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(conversationId, request, requestOptions));
  }
  private async __create(
    conversationId: string,
    request: ElevenLabs.agents.conversations.BodyUploadFileV1ConvaiConversationsConversationIdFilesPost,
    requestOptions?: FilesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ConvAiFileUploadResponseModel>> {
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
      .setPath('/v1/convai/conversations/{conversation_id}/files')
      .setRequestSchema(bodyUploadFileV1ConvaiConversationsConversationIdFilesPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: convAiFileUploadResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'conversation_id',
        value: conversationId,
      })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ConvAiFileUploadResponseModel>(_request);
  }
}
