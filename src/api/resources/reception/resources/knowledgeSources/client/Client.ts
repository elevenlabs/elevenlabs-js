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
  ReceptionKnowledgeSource,
  receptionKnowledgeSource,
} from '../../../../../types/ReceptionKnowledgeSource';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  AddUrlRequest,
  BodySmbUploadKnowledgeSource,
  DeleteKnowledgeSourcesRequest,
  GetKnowledgeSourcesRequest,
  ListKnowledgeSourcesRequest,
} from './requests';
import { bodySmbUploadKnowledgeSourceRequest } from '../types/BodySmbUploadKnowledgeSource';
import { addUrlRequestRequest } from '../types/AddUrlRequest';

export declare namespace KnowledgeSourcesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for KnowledgeSources operations.
 * Provides methods to interact with KnowledgeSources-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class KnowledgeSourcesClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected uploadConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected addUrlConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for upload.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUploadConfig(config: Partial<BaseClientOptions>): this {
    this.uploadConfig = config;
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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for addUrl.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAddUrlConfig(config: Partial<BaseClientOptions>): this {
    this.addUrlConfig = config;
    return this;
  }

  /**
   * List all knowledge sources for the current workspace
   * @param {ElevenLabs.reception.ListKnowledgeSourcesRequest} request
   * @param {KnowledgeSourcesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionKnowledgeSource[]>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.knowledgeSources.list({
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  list(
    request: ElevenLabs.reception.ListKnowledgeSourcesRequest,
    requestOptions?: KnowledgeSourcesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionKnowledgeSource[]> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.reception.ListKnowledgeSourcesRequest,
    requestOptions?: KnowledgeSourcesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionKnowledgeSource[]>> {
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
      .setPath('/v1/reception/knowledge-sources')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.list(receptionKnowledgeSource),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionKnowledgeSource[]>(_request);
  }

  /**
   * Upload a file as a knowledge source
   * @param {ElevenLabs.reception.BodySmbUploadKnowledgeSource} request
   * @param {KnowledgeSourcesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionKnowledgeSource>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.knowledgeSources.upload({
   *         xiWorkspaceId: "xiWorkspaceId",
   *         file: fs.createReadStream("/path/to/your/file")
   *     })
   */
  upload(
    request: ElevenLabs.reception.BodySmbUploadKnowledgeSource,
    requestOptions?: KnowledgeSourcesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionKnowledgeSource> {
    return HttpResponsePromise.fromPromise(this.__upload(request, requestOptions));
  }
  private async __upload(
    request: ElevenLabs.reception.BodySmbUploadKnowledgeSource,
    requestOptions?: KnowledgeSourcesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionKnowledgeSource>> {
    const resolvedConfig = this.getResolvedConfig(this.uploadConfig, requestOptions);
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
      .setPath('/v1/reception/knowledge-sources')
      .setRequestSchema(bodySmbUploadKnowledgeSourceRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: receptionKnowledgeSource,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addBody({ file: request.file })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionKnowledgeSource>(_request);
  }

  /**
   * Get a specific knowledge source by ID
   * @param {string} sourceId - ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.
   * @param {ElevenLabs.reception.GetKnowledgeSourcesRequest} request
   * @param {KnowledgeSourcesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionKnowledgeSource>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.knowledgeSources.get("ksource_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  get(
    sourceId: string,
    request: ElevenLabs.reception.GetKnowledgeSourcesRequest,
    requestOptions?: KnowledgeSourcesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionKnowledgeSource> {
    return HttpResponsePromise.fromPromise(this.__get(sourceId, request, requestOptions));
  }
  private async __get(
    sourceId: string,
    request: ElevenLabs.reception.GetKnowledgeSourcesRequest,
    requestOptions?: KnowledgeSourcesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionKnowledgeSource>> {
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
      .setPath('/v1/reception/knowledge-sources/{source_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionKnowledgeSource,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'source_id',
        value: sourceId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionKnowledgeSource>(_request);
  }

  /**
   * Delete a knowledge source
   * @param {string} sourceId - ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.
   * @param {ElevenLabs.reception.DeleteKnowledgeSourcesRequest} request
   * @param {KnowledgeSourcesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, string>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.knowledgeSources.delete("ksource_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  delete(
    sourceId: string,
    request: ElevenLabs.reception.DeleteKnowledgeSourcesRequest,
    requestOptions?: KnowledgeSourcesClient.RequestOptions,
  ): HttpResponsePromise<Record<string, string>> {
    return HttpResponsePromise.fromPromise(this.__delete(sourceId, request, requestOptions));
  }
  private async __delete(
    sourceId: string,
    request: ElevenLabs.reception.DeleteKnowledgeSourcesRequest,
    requestOptions?: KnowledgeSourcesClient.RequestOptions,
  ): Promise<WithRawResponse<Record<string, string>>> {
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
      .setPath('/v1/reception/knowledge-sources/{source_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), core.serialization.string()),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'source_id',
        value: sourceId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<Record<string, string>>(_request);
  }

  /**
   * Add a URL as a knowledge source
   * @param {ElevenLabs.reception.AddUrlRequest} request
   * @param {KnowledgeSourcesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionKnowledgeSource>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.knowledgeSources.addUrl({
   *         xiWorkspaceId: "xiWorkspaceId",
   *         url: "https://example.com"
   *     })
   */
  addUrl(
    request: ElevenLabs.reception.AddUrlRequest,
    requestOptions?: KnowledgeSourcesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionKnowledgeSource> {
    return HttpResponsePromise.fromPromise(this.__addUrl(request, requestOptions));
  }
  private async __addUrl(
    request: ElevenLabs.reception.AddUrlRequest,
    requestOptions?: KnowledgeSourcesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionKnowledgeSource>> {
    const resolvedConfig = this.getResolvedConfig(this.addUrlConfig, requestOptions);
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
      .setPath('/v1/reception/knowledge-sources/urls')
      .setRequestSchema(addUrlRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionKnowledgeSource,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ url: request.url, crawlEntireSite: request.crawlEntireSite })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionKnowledgeSource>(_request);
  }
}
