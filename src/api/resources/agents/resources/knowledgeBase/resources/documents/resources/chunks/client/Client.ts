import * as core from '../../../../../../../../../../core';
import type * as ElevenLabs from '../../../../../../../../..';
import { BaseService } from '../../../../../../../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../../../../../../../http/types';
import { RequestBuilder } from '../../../../../../../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../../../../../../../http/serialization/base-serializer';
import { ElevenLabsError } from '../../../../../../../../../../http/errors/throwable-error';
import {
  HttpResponsePromise,
  WithRawResponse,
} from '../../../../../../../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../../../../../../../http/utils/supplier';
import { ElevenLabsEnvironment } from '../../../../../../../../../../http/environment';
import {
  KnowledgeBaseDocumentChunksResponseModel,
  knowledgeBaseDocumentChunksResponseModel,
} from '../../../../../../../../../types/KnowledgeBaseDocumentChunksResponseModel';
import { HttpValidationError } from '../../../../../../../../../types/HttpValidationError';
import { ListChunksRequest } from './requests';

export declare namespace ChunksClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Chunks operations.
 * Provides methods to interact with Chunks-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ChunksClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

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
   * Get all RAG chunks for a specific knowledge base document.
   * @param {string} documentationId - The id of a document from the knowledge base. This is returned on document addition.
   * @param {ElevenLabs.agents.knowledgeBase.documents.ListChunksRequest} request
   * @param {ChunksClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.KnowledgeBaseDocumentChunksResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.chunks.list("21m00Tcm4TlvDq8ikWAM", {
   *         embeddingModel: "e5_mistral_7b_instruct"
   *     })
   */
  list(
    documentationId: string,
    request: ElevenLabs.agents.knowledgeBase.documents.ListChunksRequest,
    requestOptions?: ChunksClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.KnowledgeBaseDocumentChunksResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(documentationId, request, requestOptions));
  }
  private async __list(
    documentationId: string,
    request: ElevenLabs.agents.knowledgeBase.documents.ListChunksRequest,
    requestOptions?: ChunksClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.KnowledgeBaseDocumentChunksResponseModel>> {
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
      .setPath('/v1/convai/knowledge-base/{documentation_id}/chunks')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: knowledgeBaseDocumentChunksResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'documentation_id',
        value: documentationId,
      })
      .addQueryParam({
        key: 'embedding_model',
        value: request.embeddingModel,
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
    return this.client.callWithRawResponse<ElevenLabs.KnowledgeBaseDocumentChunksResponseModel>(
      _request,
    );
  }
}
