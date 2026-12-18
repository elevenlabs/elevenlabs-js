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
  DubbingLanguageListResponse,
  dubbingLanguageListResponse,
} from '../../../../../../../types/DubbingLanguageListResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { ListLanguageRequest } from './requests';
import {
  BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost,
  bodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePostRequest,
} from '../types/BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost';
import {
  DubbingLanguageResponse,
  dubbingLanguageResponse,
} from '../../../../../../../types/DubbingLanguageResponse';
import { TranscriptClient } from '../resources/transcript/client/Client';

export declare namespace LanguageClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Language operations.
 * Provides methods to interact with Language-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class LanguageClient extends BaseService {
  protected _transcript: TranscriptClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get transcript(): TranscriptClient {
    return (this._transcript ??= new TranscriptClient(this._options));
  }

  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * List a project's language targets, cursor-paginated, each with signed output URLs once it has produced an output.
   * @param {string} projectId - Identifier of the parent dubbing project.
   * @param {ElevenLabs.dubbing.project.ListLanguageRequest} request
   * @param {LanguageClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DubbingLanguageListResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.project.language.list("projectId")
   */
  list(
    projectId: string,
    request: ElevenLabs.dubbing.project.ListLanguageRequest = {},
    requestOptions?: LanguageClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingLanguageListResponse> {
    return HttpResponsePromise.fromPromise(this.__list(projectId, request, requestOptions));
  }
  private async __list(
    projectId: string,
    request: ElevenLabs.dubbing.project.ListLanguageRequest = {},
    requestOptions?: LanguageClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingLanguageListResponse>> {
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
      .setPath('/v1/dubbing/project/{project_id}/language')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: dubbingLanguageListResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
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
        key: 'status',
        value: request.status,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DubbingLanguageListResponse>(_request);
  }

  /**
 * Add a language to dub a project into, and queue the dub.
This is the call that produces dubbed audio, and it is billed per generation. The target is created `queued` and starts as soon as the project is `ready`, so it can be added at any point after the project is created. It inherits the project's dubbing model and cannot pick another.

A project created with `webhook_ids` sends a `dubbing_language_completed` event carrying the output download URLs, so we recommend subscribing rather than polling this target to completion.
 * @param {string} projectId - Identifier of the parent dubbing project.
 * @param {ElevenLabs.dubbing.project.BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost} request
 * @param {LanguageClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<ElevenLabs.DubbingLanguageResponse>} - Successful Response
 *
 * @throws {@link ElevenLabs.UnprocessableEntityError}
 * @throws {@link errors.ElevenLabsError}
 * @throws {@link errors.ElevenLabsTimeoutError}
 *
 * @example
 *     await client.dubbing.project.language.create("projectId", {
 *         targetLanguage: "targetLanguage"
 *     })
 */
  create(
    projectId: string,
    request: ElevenLabs.dubbing.project.BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost,
    requestOptions?: LanguageClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingLanguageResponse> {
    return HttpResponsePromise.fromPromise(this.__create(projectId, request, requestOptions));
  }
  private async __create(
    projectId: string,
    request: ElevenLabs.dubbing.project.BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost,
    requestOptions?: LanguageClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingLanguageResponse>> {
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
      .setPath('/v1/dubbing/project/{project_id}/language')
      .setRequestSchema(bodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: dubbingLanguageResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DubbingLanguageResponse>(_request);
  }

  /**
   * Full language-target detail. Once the target reports `completed`, `outputs` carries the signed download URLs. To learn when that happens, we recommend the project's `webhook_ids` subscription rather than polling this endpoint; fetch here when a delivered URL has expired, or to reconcile after an edit.
   * @param {string} projectId - Identifier of the parent dubbing project.
   * @param {string} languageId - Identifier of the language target to fetch.
   * @param {LanguageClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DubbingLanguageResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.project.language.get("projectId", "languageId")
   */
  get(
    projectId: string,
    languageId: string,
    requestOptions?: LanguageClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingLanguageResponse> {
    return HttpResponsePromise.fromPromise(this.__get(projectId, languageId, requestOptions));
  }
  private async __get(
    projectId: string,
    languageId: string,
    requestOptions?: LanguageClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingLanguageResponse>> {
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
      .setPath('/v1/dubbing/project/{project_id}/language/{language_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: dubbingLanguageResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .addPathParam({
        key: 'language_id',
        value: languageId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DubbingLanguageResponse>(_request);
  }

  /**
   * Delete a language target and its outputs, leaving the project and its other languages intact. This cannot be undone, and a dub already running is still billed.
   * @param {string} projectId - Identifier of the parent dubbing project.
   * @param {string} languageId - Identifier of the language target to delete.
   * @param {LanguageClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.project.language.delete("projectId", "languageId")
   */
  delete(
    projectId: string,
    languageId: string,
    requestOptions?: LanguageClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__delete(projectId, languageId, requestOptions));
  }
  private async __delete(
    projectId: string,
    languageId: string,
    requestOptions?: LanguageClient.RequestOptions,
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
      .setPath('/v1/dubbing/project/{project_id}/language/{language_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 204,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .addPathParam({
        key: 'language_id',
        value: languageId,
      })
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }
}
