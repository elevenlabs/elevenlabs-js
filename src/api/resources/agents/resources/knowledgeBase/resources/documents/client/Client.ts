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
  BodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost,
  bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostRequest,
} from '../types/BodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost';
import {
  AddKnowledgeBaseResponseModel,
  addKnowledgeBaseResponseModel,
} from '../../../../../../../types/AddKnowledgeBaseResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import {
  BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost,
  bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePostRequest,
} from '../types/BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost';
import {
  BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost,
  bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostRequest,
} from '../types/BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost';
import {
  BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost,
  bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostRequest,
} from '../types/BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost';
import { GetDocumentsResponse, getDocumentsResponse } from '../types/GetDocumentsResponse';
import {
  BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost,
  DeleteDocumentsRequest,
  GetAgentsDocumentsRequest,
  GetDocumentsRequest,
} from './requests';
import {
  BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch,
  bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchRequest,
} from '../types/BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch';
import { UpdateDocumentsResponse, updateDocumentsResponse } from '../types/UpdateDocumentsResponse';
import {
  GetDocumentChunkingOverrideResponseModel,
  getDocumentChunkingOverrideResponseModel,
} from '../../../../../../../types/GetDocumentChunkingOverrideResponseModel';
import {
  UpdateDocumentChunkingOverrideRequestModel,
  updateDocumentChunkingOverrideRequestModelRequest,
} from '../types/UpdateDocumentChunkingOverrideRequestModel';
import {
  UpdateDocumentChunkingOverrideResponseModel,
  updateDocumentChunkingOverrideResponseModel,
} from '../../../../../../../types/UpdateDocumentChunkingOverrideResponseModel';
import {
  GetKnowledgeBaseDependentAgentsResponseModel,
  getKnowledgeBaseDependentAgentsResponseModel,
} from '../../../../../../../types/GetKnowledgeBaseDependentAgentsResponseModel';
import { getDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPostRequest } from '../types/BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost';
import {
  KnowledgeBaseSourceFileUrlResponseModel,
  knowledgeBaseSourceFileUrlResponseModel,
} from '../../../../../../../types/KnowledgeBaseSourceFileUrlResponseModel';
import {
  BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost,
  bodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePostRequest,
} from '../types/BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost';
import {
  BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost,
  bodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostRequest,
} from '../types/BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost';
import {
  BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePost,
  bodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePostRequest,
} from '../types/BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePost';
import {
  BulkDeleteDocumentsResponseValue,
  bulkDeleteDocumentsResponseValue,
} from '../types/BulkDeleteDocumentsResponseValue';
import { SummariesClient } from '../resources/summaries/client/Client';
import { ChunkClient } from '../resources/chunk/client/Client';
import { ChunksClient } from '../resources/chunks/client/Client';

export declare namespace DocumentsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Documents operations.
 * Provides methods to interact with Documents-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class DocumentsClient extends BaseService {
  protected _summaries: SummariesClient | undefined;
  protected _chunk: ChunkClient | undefined;
  protected _chunks: ChunksClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get summaries(): SummariesClient {
    return (this._summaries ??= new SummariesClient(this._options));
  }

  public get chunk(): ChunkClient {
    return (this._chunk ??= new ChunkClient(this._options));
  }

  public get chunks(): ChunksClient {
    return (this._chunks ??= new ChunksClient(this._options));
  }

  protected createFromUrlConfig?: Partial<BaseClientOptions>;

  protected createFromFileConfig?: Partial<BaseClientOptions>;

  protected createFromTextConfig?: Partial<BaseClientOptions>;

  protected createFolderConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected getChunkingOverrideConfig?: Partial<BaseClientOptions>;

  protected updateChunkingOverrideConfig?: Partial<BaseClientOptions>;

  protected getAgentsConfig?: Partial<BaseClientOptions>;

  protected getBulkAgentsConfig?: Partial<BaseClientOptions>;

  protected getContentConfig?: Partial<BaseClientOptions>;

  protected getSourceFileUrlConfig?: Partial<BaseClientOptions>;

  protected moveConfig?: Partial<BaseClientOptions>;

  protected bulkMoveConfig?: Partial<BaseClientOptions>;

  protected bulkDeleteConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for createFromUrl.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateFromUrlConfig(config: Partial<BaseClientOptions>): this {
    this.createFromUrlConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for createFromFile.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateFromFileConfig(config: Partial<BaseClientOptions>): this {
    this.createFromFileConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for createFromText.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateFromTextConfig(config: Partial<BaseClientOptions>): this {
    this.createFromTextConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for createFolder.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateFolderConfig(config: Partial<BaseClientOptions>): this {
    this.createFolderConfig = config;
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
   * Sets method-level configuration for getChunkingOverride.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetChunkingOverrideConfig(config: Partial<BaseClientOptions>): this {
    this.getChunkingOverrideConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for updateChunkingOverride.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateChunkingOverrideConfig(config: Partial<BaseClientOptions>): this {
    this.updateChunkingOverrideConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getAgents.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetAgentsConfig(config: Partial<BaseClientOptions>): this {
    this.getAgentsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getBulkAgents.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetBulkAgentsConfig(config: Partial<BaseClientOptions>): this {
    this.getBulkAgentsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getContent.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetContentConfig(config: Partial<BaseClientOptions>): this {
    this.getContentConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getSourceFileUrl.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetSourceFileUrlConfig(config: Partial<BaseClientOptions>): this {
    this.getSourceFileUrlConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for move.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setMoveConfig(config: Partial<BaseClientOptions>): this {
    this.moveConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for bulkMove.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setBulkMoveConfig(config: Partial<BaseClientOptions>): this {
    this.bulkMoveConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for bulkDelete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setBulkDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.bulkDeleteConfig = config;
    return this;
  }

  /**
   * Create a knowledge base document generated by scraping the given webpage.
   * @param {ElevenLabs.agents.knowledgeBase.BodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost} request
   * @param {DocumentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddKnowledgeBaseResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.createFromUrl({
   *         url: "url"
   *     })
   */
  createFromUrl(
    request: ElevenLabs.agents.knowledgeBase.BodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost,
    requestOptions?: DocumentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddKnowledgeBaseResponseModel> {
    return HttpResponsePromise.fromPromise(this.__createFromUrl(request, requestOptions));
  }
  private async __createFromUrl(
    request: ElevenLabs.agents.knowledgeBase.BodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost,
    requestOptions?: DocumentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AddKnowledgeBaseResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.createFromUrlConfig, requestOptions);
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
      .setPath('/v1/convai/knowledge-base/url')
      .setRequestSchema(bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: addKnowledgeBaseResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AddKnowledgeBaseResponseModel>(_request);
  }

  /**
   * Create a knowledge base document generated form the uploaded file.
   * @param {ElevenLabs.agents.knowledgeBase.BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost} request
   * @param {DocumentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddKnowledgeBaseResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.createFromFile({
   *         file: fs.createReadStream("/path/to/your/file")
   *     })
   */
  createFromFile(
    request: ElevenLabs.agents.knowledgeBase.BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost,
    requestOptions?: DocumentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddKnowledgeBaseResponseModel> {
    return HttpResponsePromise.fromPromise(this.__createFromFile(request, requestOptions));
  }
  private async __createFromFile(
    request: ElevenLabs.agents.knowledgeBase.BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost,
    requestOptions?: DocumentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AddKnowledgeBaseResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.createFromFileConfig, requestOptions);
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
      .setPath('/v1/convai/knowledge-base/file')
      .setRequestSchema(bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: addKnowledgeBaseResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AddKnowledgeBaseResponseModel>(_request);
  }

  /**
   * Create a knowledge base document containing the provided text.
   * @param {ElevenLabs.agents.knowledgeBase.BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost} request
   * @param {DocumentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddKnowledgeBaseResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.createFromText({
   *         text: "text"
   *     })
   */
  createFromText(
    request: ElevenLabs.agents.knowledgeBase.BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost,
    requestOptions?: DocumentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddKnowledgeBaseResponseModel> {
    return HttpResponsePromise.fromPromise(this.__createFromText(request, requestOptions));
  }
  private async __createFromText(
    request: ElevenLabs.agents.knowledgeBase.BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost,
    requestOptions?: DocumentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AddKnowledgeBaseResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.createFromTextConfig, requestOptions);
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
      .setPath('/v1/convai/knowledge-base/text')
      .setRequestSchema(bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: addKnowledgeBaseResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AddKnowledgeBaseResponseModel>(_request);
  }

  /**
   * Create a folder used for grouping documents together.
   * @param {ElevenLabs.agents.knowledgeBase.BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost} request
   * @param {DocumentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddKnowledgeBaseResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.createFolder({
   *         name: "name"
   *     })
   */
  createFolder(
    request: ElevenLabs.agents.knowledgeBase.BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost,
    requestOptions?: DocumentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddKnowledgeBaseResponseModel> {
    return HttpResponsePromise.fromPromise(this.__createFolder(request, requestOptions));
  }
  private async __createFolder(
    request: ElevenLabs.agents.knowledgeBase.BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost,
    requestOptions?: DocumentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AddKnowledgeBaseResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.createFolderConfig, requestOptions);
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
      .setPath('/v1/convai/knowledge-base/folder')
      .setRequestSchema(bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: addKnowledgeBaseResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AddKnowledgeBaseResponseModel>(_request);
  }

  /**
   * Get details about a specific documentation making up the agent's knowledge base
   * @param {string} documentationId - The id of a document from the knowledge base. This is returned on document addition.
   * @param {ElevenLabs.agents.knowledgeBase.GetDocumentsRequest} request
   * @param {DocumentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.agents.knowledgeBase.GetDocumentsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.get("21m00Tcm4TlvDq8ikWAM")
   */
  get(
    documentationId: string,
    request: ElevenLabs.agents.knowledgeBase.GetDocumentsRequest = {},
    requestOptions?: DocumentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.agents.knowledgeBase.GetDocumentsResponse> {
    return HttpResponsePromise.fromPromise(this.__get(documentationId, request, requestOptions));
  }
  private async __get(
    documentationId: string,
    request: ElevenLabs.agents.knowledgeBase.GetDocumentsRequest = {},
    requestOptions?: DocumentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.agents.knowledgeBase.GetDocumentsResponse>> {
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
      .setPath('/v1/convai/knowledge-base/{documentation_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getDocumentsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'documentation_id',
        value: documentationId,
      })
      .addQueryParam({
        key: 'agent_id',
        value: request.agentId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.agents.knowledgeBase.GetDocumentsResponse>(
      _request,
    );
  }

  /**
   * Update the name, content and/or auto-sync settings of a document.
   * @param {string} documentationId - The id of a document from the knowledge base. This is returned on document addition.
   * @param {ElevenLabs.agents.knowledgeBase.BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch} request
   * @param {DocumentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.agents.knowledgeBase.UpdateDocumentsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.update("21m00Tcm4TlvDq8ikWAM", {})
   */
  update(
    documentationId: string,
    request: ElevenLabs.agents.knowledgeBase.BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch = {},
    requestOptions?: DocumentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.agents.knowledgeBase.UpdateDocumentsResponse> {
    return HttpResponsePromise.fromPromise(this.__update(documentationId, request, requestOptions));
  }
  private async __update(
    documentationId: string,
    request: ElevenLabs.agents.knowledgeBase.BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch = {},
    requestOptions?: DocumentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.agents.knowledgeBase.UpdateDocumentsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.updateConfig, requestOptions);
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
        .setMethod('PATCH')
        .setPath('/v1/convai/knowledge-base/{documentation_id}')
        .setRequestSchema(bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchRequest)
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: updateDocumentsResponse,
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([422])
        .addPathParam({
          key: 'documentation_id',
          value: documentationId,
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.agents.knowledgeBase.UpdateDocumentsResponse>(
      _request,
    );
  }

  /**
   * Delete a document or folder from the knowledge base.
   * @param {string} documentationId - The id of a document from the knowledge base. This is returned on document addition.
   * @param {ElevenLabs.agents.knowledgeBase.DeleteDocumentsRequest} request
   * @param {DocumentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.delete("21m00Tcm4TlvDq8ikWAM")
   */
  delete(
    documentationId: string,
    request: ElevenLabs.agents.knowledgeBase.DeleteDocumentsRequest = {},
    requestOptions?: DocumentsClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__delete(documentationId, request, requestOptions));
  }
  private async __delete(
    documentationId: string,
    request: ElevenLabs.agents.knowledgeBase.DeleteDocumentsRequest = {},
    requestOptions?: DocumentsClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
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
      .setPath('/v1/convai/knowledge-base/{documentation_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'documentation_id',
        value: documentationId,
      })
      .addQueryParam({
        key: 'force',
        value: request.force,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }

  /**
   * Get the stored and effective RAG chunking overrides for a document or folder.
   * @param {string} documentationId - The id of a document from the knowledge base. This is returned on document addition.
   * @param {DocumentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetDocumentChunkingOverrideResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.getChunkingOverride("21m00Tcm4TlvDq8ikWAM")
   */
  getChunkingOverride(
    documentationId: string,
    requestOptions?: DocumentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetDocumentChunkingOverrideResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__getChunkingOverride(documentationId, requestOptions),
    );
  }
  private async __getChunkingOverride(
    documentationId: string,
    requestOptions?: DocumentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetDocumentChunkingOverrideResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getChunkingOverrideConfig, requestOptions);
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
      .setPath('/v1/convai/knowledge-base/{documentation_id}/chunking-override')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getDocumentChunkingOverrideResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'documentation_id',
        value: documentationId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetDocumentChunkingOverrideResponseModel>(
      _request,
    );
  }

  /**
   * Set or clear the RAG chunking override for a document or folder.
   * @param {string} documentationId - The id of a document from the knowledge base. This is returned on document addition.
   * @param {ElevenLabs.agents.knowledgeBase.UpdateDocumentChunkingOverrideRequestModel} request
   * @param {DocumentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.UpdateDocumentChunkingOverrideResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.updateChunkingOverride("21m00Tcm4TlvDq8ikWAM", {
   *         chunkingOverride: {}
   *     })
   */
  updateChunkingOverride(
    documentationId: string,
    request: ElevenLabs.agents.knowledgeBase.UpdateDocumentChunkingOverrideRequestModel,
    requestOptions?: DocumentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.UpdateDocumentChunkingOverrideResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__updateChunkingOverride(documentationId, request, requestOptions),
    );
  }
  private async __updateChunkingOverride(
    documentationId: string,
    request: ElevenLabs.agents.knowledgeBase.UpdateDocumentChunkingOverrideRequestModel,
    requestOptions?: DocumentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.UpdateDocumentChunkingOverrideResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(
      this.updateChunkingOverrideConfig,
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
      .setPath('/v1/convai/knowledge-base/{documentation_id}/chunking-override')
      .setRequestSchema(updateDocumentChunkingOverrideRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: updateDocumentChunkingOverrideResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'documentation_id',
        value: documentationId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.UpdateDocumentChunkingOverrideResponseModel>(
      _request,
    );
  }

  /**
   * Get a list of agents depending on this knowledge base document
   * @param {string} documentationId - The id of a document from the knowledge base. This is returned on document addition.
   * @param {ElevenLabs.agents.knowledgeBase.GetAgentsDocumentsRequest} request
   * @param {DocumentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetKnowledgeBaseDependentAgentsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.getAgents("21m00Tcm4TlvDq8ikWAM")
   */
  getAgents(
    documentationId: string,
    request: ElevenLabs.agents.knowledgeBase.GetAgentsDocumentsRequest = {},
    requestOptions?: DocumentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetKnowledgeBaseDependentAgentsResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__getAgents(documentationId, request, requestOptions),
    );
  }
  private async __getAgents(
    documentationId: string,
    request: ElevenLabs.agents.knowledgeBase.GetAgentsDocumentsRequest = {},
    requestOptions?: DocumentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetKnowledgeBaseDependentAgentsResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getAgentsConfig, requestOptions);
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
      .setPath('/v1/convai/knowledge-base/{documentation_id}/dependent-agents')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getKnowledgeBaseDependentAgentsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'documentation_id',
        value: documentationId,
      })
      .addQueryParam({
        key: 'dependent_type',
        value: request.dependentType,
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
    return this.client.callWithRawResponse<ElevenLabs.GetKnowledgeBaseDependentAgentsResponseModel>(
      _request,
    );
  }

  /**
   * Get a list of agents depending on any of the given knowledge base documents.
   * @param {ElevenLabs.agents.knowledgeBase.BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost} request
   * @param {DocumentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetKnowledgeBaseDependentAgentsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.getBulkAgents({
   *         documentIds: ["documentIds"]
   *     })
   */
  getBulkAgents(
    request: ElevenLabs.agents.knowledgeBase.BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost,
    requestOptions?: DocumentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetKnowledgeBaseDependentAgentsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__getBulkAgents(request, requestOptions));
  }
  private async __getBulkAgents(
    request: ElevenLabs.agents.knowledgeBase.BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost,
    requestOptions?: DocumentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetKnowledgeBaseDependentAgentsResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getBulkAgentsConfig, requestOptions);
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
      .setPath('/v1/convai/knowledge-base/dependent-agents')
      .setRequestSchema(
        getDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPostRequest,
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getKnowledgeBaseDependentAgentsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'dependent_type',
        value: request.dependentType,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ documentIds: request.documentIds })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetKnowledgeBaseDependentAgentsResponseModel>(
      _request,
    );
  }

  /**
   * Get the entire content of a document from the knowledge base
   * @param {string} documentationId - The id of a document from the knowledge base. This is returned on document addition.
   * @param {DocumentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<string>} - Streaming document content
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.getContent("21m00Tcm4TlvDq8ikWAM")
   */
  getContent(
    documentationId: string,
    requestOptions?: DocumentsClient.RequestOptions,
  ): HttpResponsePromise<string> {
    return HttpResponsePromise.fromPromise(this.__getContent(documentationId, requestOptions));
  }
  private async __getContent(
    documentationId: string,
    requestOptions?: DocumentsClient.RequestOptions,
  ): Promise<WithRawResponse<string>> {
    const resolvedConfig = this.getResolvedConfig(this.getContentConfig, requestOptions);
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
      .setPath('/v1/convai/knowledge-base/{documentation_id}/content')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.string(),
        contentType: ContentType.Text,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'documentation_id',
        value: documentationId,
      })
      .build();
    return this.client.callWithRawResponse<string>(_request);
  }

  /**
   * Get a signed URL to download the original source file of a file-type document from the knowledge base
   * @param {string} documentationId - The id of a document from the knowledge base. This is returned on document addition.
   * @param {DocumentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.KnowledgeBaseSourceFileUrlResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.getSourceFileUrl("21m00Tcm4TlvDq8ikWAM")
   */
  getSourceFileUrl(
    documentationId: string,
    requestOptions?: DocumentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.KnowledgeBaseSourceFileUrlResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__getSourceFileUrl(documentationId, requestOptions),
    );
  }
  private async __getSourceFileUrl(
    documentationId: string,
    requestOptions?: DocumentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.KnowledgeBaseSourceFileUrlResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getSourceFileUrlConfig, requestOptions);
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
      .setPath('/v1/convai/knowledge-base/{documentation_id}/source-file-url')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: knowledgeBaseSourceFileUrlResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'documentation_id',
        value: documentationId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.KnowledgeBaseSourceFileUrlResponseModel>(
      _request,
    );
  }

  /**
   * Moves the entity from one folder to another.
   * @param {string} documentId - The id of a document from the knowledge base. This is returned on document addition.
   * @param {ElevenLabs.agents.knowledgeBase.BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost} request
   * @param {DocumentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.move("21m00Tcm4TlvDq8ikWAM", {})
   */
  move(
    documentId: string,
    request: ElevenLabs.agents.knowledgeBase.BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost = {},
    requestOptions?: DocumentsClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__move(documentId, request, requestOptions));
  }
  private async __move(
    documentId: string,
    request: ElevenLabs.agents.knowledgeBase.BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost = {},
    requestOptions?: DocumentsClient.RequestOptions,
  ): Promise<WithRawResponse<void>> {
    const resolvedConfig = this.getResolvedConfig(this.moveConfig, requestOptions);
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
        .setPath('/v1/convai/knowledge-base/{document_id}/move')
        .setRequestSchema(bodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePostRequest)
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
          contentType: ContentType.NoContent,
          status: 200,
        })
        .setDeclaredErrorStatuses([422])
        .addPathParam({
          key: 'document_id',
          value: documentId,
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<void>(_request);
  }

  /**
   * Moves multiple entities from one folder to another.
   * @param {ElevenLabs.agents.knowledgeBase.BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost} request
   * @param {DocumentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.bulkMove({
   *         documentIds: ["documentIds"]
   *     })
   */
  bulkMove(
    request: ElevenLabs.agents.knowledgeBase.BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost,
    requestOptions?: DocumentsClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__bulkMove(request, requestOptions));
  }
  private async __bulkMove(
    request: ElevenLabs.agents.knowledgeBase.BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost,
    requestOptions?: DocumentsClient.RequestOptions,
  ): Promise<WithRawResponse<void>> {
    const resolvedConfig = this.getResolvedConfig(this.bulkMoveConfig, requestOptions);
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
      .setPath('/v1/convai/knowledge-base/bulk-move')
      .setRequestSchema(bodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }

  /**
   * Delete multiple documents or folders from the knowledge base. Each id succeeds or fails independently.
   * @param {ElevenLabs.agents.knowledgeBase.BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePost} request
   * @param {DocumentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, ElevenLabs.agents.knowledgeBase.BulkDeleteDocumentsResponseValue>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.bulkDelete({
   *         documentIds: ["documentIds"]
   *     })
   */
  bulkDelete(
    request: ElevenLabs.agents.knowledgeBase.BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePost,
    requestOptions?: DocumentsClient.RequestOptions,
  ): HttpResponsePromise<
    Record<string, ElevenLabs.agents.knowledgeBase.BulkDeleteDocumentsResponseValue>
  > {
    return HttpResponsePromise.fromPromise(this.__bulkDelete(request, requestOptions));
  }
  private async __bulkDelete(
    request: ElevenLabs.agents.knowledgeBase.BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePost,
    requestOptions?: DocumentsClient.RequestOptions,
  ): Promise<
    WithRawResponse<
      Record<string, ElevenLabs.agents.knowledgeBase.BulkDeleteDocumentsResponseValue>
    >
  > {
    const resolvedConfig = this.getResolvedConfig(this.bulkDeleteConfig, requestOptions);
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
      .setPath('/v1/convai/knowledge-base/bulk-delete')
      .setRequestSchema(
        bodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePostRequest,
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(
          core.serialization.string(),
          bulkDeleteDocumentsResponseValue,
        ),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<
      Record<string, ElevenLabs.agents.knowledgeBase.BulkDeleteDocumentsResponseValue>
    >(_request);
  }
}
