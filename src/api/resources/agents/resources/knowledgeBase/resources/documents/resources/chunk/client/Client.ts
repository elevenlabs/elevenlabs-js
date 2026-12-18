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
  KnowledgeBaseDocumentChunkResponseModel,
  knowledgeBaseDocumentChunkResponseModel,
} from '../../../../../../../../../types/KnowledgeBaseDocumentChunkResponseModel';
import { HttpValidationError } from '../../../../../../../../../types/HttpValidationError';
import { GetChunkRequest } from './requests';

export declare namespace ChunkClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Chunk operations.
 * Provides methods to interact with Chunk-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ChunkClient extends BaseService {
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
   * Get details about a specific documentation part used by RAG.
   * @param {string} documentationId - The id of a document from the knowledge base. This is returned on document addition.
   * @param {string} chunkId - The id of a document RAG chunk from the knowledge base.
   * @param {ElevenLabs.agents.knowledgeBase.documents.GetChunkRequest} request
   * @param {ChunkClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.KnowledgeBaseDocumentChunkResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.chunk.get("21m00Tcm4TlvDq8ikWAM", 1)
   */
  get(
    documentationId: string,
    chunkId: string,
    request: ElevenLabs.agents.knowledgeBase.documents.GetChunkRequest = {},
    requestOptions?: ChunkClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.KnowledgeBaseDocumentChunkResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__get(documentationId, chunkId, request, requestOptions),
    );
  }
  private async __get(
    documentationId: string,
    chunkId: string,
    request: ElevenLabs.agents.knowledgeBase.documents.GetChunkRequest = {},
    requestOptions?: ChunkClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.KnowledgeBaseDocumentChunkResponseModel>> {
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
      .setPath('/v1/convai/knowledge-base/{documentation_id}/chunk/{chunk_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: knowledgeBaseDocumentChunkResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'documentation_id',
        value: documentationId,
      })
      .addPathParam({
        key: 'chunk_id',
        value: chunkId,
      })
      .addQueryParam({
        key: 'embedding_model',
        value: request.embeddingModel,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.KnowledgeBaseDocumentChunkResponseModel>(
      _request,
    );
  }
}
