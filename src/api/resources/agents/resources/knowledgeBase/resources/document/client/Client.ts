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
  BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch,
  bodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatchRequest,
} from '../types/BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch';
import {
  UpdateFileDocumentResponse,
  updateFileDocumentResponse,
} from '../types/UpdateFileDocumentResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { RefreshDocumentResponse, refreshDocumentResponse } from '../types/RefreshDocumentResponse';
import { RagIndexRequestModel, ragIndexRequestModelRequest } from '../types/RagIndexRequestModel';
import {
  RagDocumentIndexResponseModel,
  ragDocumentIndexResponseModel,
} from '../../../../../../../types/RagDocumentIndexResponseModel';

export declare namespace DocumentClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Document operations.
 * Provides methods to interact with Document-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class DocumentClient extends BaseService {
  protected updateFileConfig?: Partial<BaseClientOptions>;

  protected refreshConfig?: Partial<BaseClientOptions>;

  protected computeRagIndexConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for updateFile.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateFileConfig(config: Partial<BaseClientOptions>): this {
    this.updateFileConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for refresh.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRefreshConfig(config: Partial<BaseClientOptions>): this {
    this.refreshConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for computeRagIndex.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setComputeRagIndexConfig(config: Partial<BaseClientOptions>): this {
    this.computeRagIndexConfig = config;
    return this;
  }

  /**
   * Update the source file of a file document. The document name, content, and metadata are updated to reflect the new file. Any manual content edits will be overwritten.
   * @param {string} documentationId - The id of a document from the knowledge base. This is returned on document addition.
   * @param {ElevenLabs.agents.knowledgeBase.BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch} request
   * @param {DocumentClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.agents.knowledgeBase.UpdateFileDocumentResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.document.updateFile("21m00Tcm4TlvDq8ikWAM", {
   *         file: fs.createReadStream("/path/to/your/file")
   *     })
   */
  updateFile(
    documentationId: string,
    request: ElevenLabs.agents.knowledgeBase.BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch,
    requestOptions?: DocumentClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.agents.knowledgeBase.UpdateFileDocumentResponse> {
    return HttpResponsePromise.fromPromise(
      this.__updateFile(documentationId, request, requestOptions),
    );
  }
  private async __updateFile(
    documentationId: string,
    request: ElevenLabs.agents.knowledgeBase.BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch,
    requestOptions?: DocumentClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.agents.knowledgeBase.UpdateFileDocumentResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.updateFileConfig, requestOptions);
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
      .setPath('/v1/convai/knowledge-base/{documentation_id}/update-file')
      .setRequestSchema(
        bodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatchRequest,
      )
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: updateFileDocumentResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'documentation_id',
        value: documentationId,
      })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.agents.knowledgeBase.UpdateFileDocumentResponse>(
      _request,
    );
  }

  /**
   * Manually refresh a URL document by re-fetching its content from the source URL.
   * @param {string} documentationId - The id of a document from the knowledge base. This is returned on document addition.
   * @param {DocumentClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.agents.knowledgeBase.RefreshDocumentResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.document.refresh("21m00Tcm4TlvDq8ikWAM")
   */
  refresh(
    documentationId: string,
    requestOptions?: DocumentClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.agents.knowledgeBase.RefreshDocumentResponse> {
    return HttpResponsePromise.fromPromise(this.__refresh(documentationId, requestOptions));
  }
  private async __refresh(
    documentationId: string,
    requestOptions?: DocumentClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.agents.knowledgeBase.RefreshDocumentResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.refreshConfig, requestOptions);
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
      .setPath('/v1/convai/knowledge-base/{documentation_id}/refresh')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: refreshDocumentResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'documentation_id',
        value: documentationId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.agents.knowledgeBase.RefreshDocumentResponse>(
      _request,
    );
  }

  /**
   * In case the document is not RAG indexed, it triggers rag indexing task, otherwise it just returns the current status.
   * @param {string} documentationId - The id of a document from the knowledge base. This is returned on document addition.
   * @param {ElevenLabs.agents.knowledgeBase.RagIndexRequestModel} request
   * @param {DocumentClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.RagDocumentIndexResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.document.computeRagIndex("21m00Tcm4TlvDq8ikWAM", {
   *         model: "e5_mistral_7b_instruct"
   *     })
   */
  computeRagIndex(
    documentationId: string,
    request: ElevenLabs.agents.knowledgeBase.RagIndexRequestModel,
    requestOptions?: DocumentClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.RagDocumentIndexResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__computeRagIndex(documentationId, request, requestOptions),
    );
  }
  private async __computeRagIndex(
    documentationId: string,
    request: ElevenLabs.agents.knowledgeBase.RagIndexRequestModel,
    requestOptions?: DocumentClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.RagDocumentIndexResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.computeRagIndexConfig, requestOptions);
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
      .setPath('/v1/convai/knowledge-base/{documentation_id}/rag-index')
      .setRequestSchema(ragIndexRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: ragDocumentIndexResponseModel,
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
    return this.client.callWithRawResponse<ElevenLabs.RagDocumentIndexResponseModel>(_request);
  }
}
