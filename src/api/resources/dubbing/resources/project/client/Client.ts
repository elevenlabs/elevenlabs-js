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
  DubbingProjectListResponse,
  dubbingProjectListResponse,
} from '../../../../../types/DubbingProjectListResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListProjectRequest } from './requests';
import {
  BodyCreateDubbingProjectV1DubbingProjectPost,
  bodyCreateDubbingProjectV1DubbingProjectPostRequest,
} from '../types/BodyCreateDubbingProjectV1DubbingProjectPost';
import {
  DubbingProjectResponse,
  dubbingProjectResponse,
} from '../../../../../types/DubbingProjectResponse';
import { LanguageClient } from '../resources/language/client/Client';
import { TranscriptClient } from '../resources/transcript/client/Client';

export declare namespace ProjectClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Project operations.
 * Provides methods to interact with Project-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ProjectClient extends BaseService {
  protected _language: LanguageClient | undefined;
  protected _transcript: TranscriptClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get language(): LanguageClient {
    return (this._language ??= new LanguageClient(this._options));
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
   * List the dubbing projects in your workspace that you can access, newest first, cursor-paginated. Listed projects carry no `language_ids`; fetch a project, or list its language targets, to see them.
   * @param {ElevenLabs.dubbing.ListProjectRequest} request
   * @param {ProjectClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DubbingProjectListResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.project.list()
   */
  list(
    request: ElevenLabs.dubbing.ListProjectRequest = {},
    requestOptions?: ProjectClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingProjectListResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.dubbing.ListProjectRequest = {},
    requestOptions?: ProjectClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingProjectListResponse>> {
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
      .setPath('/v1/dubbing/project')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: dubbingProjectListResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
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
      .addQueryParam({
        key: 'sort_direction',
        value: request.sortDirection,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DubbingProjectListResponse>(_request);
  }

  /**
 * Create a dubbing project from an uploaded file (`file`) or a source URL (`source_url`).
Returns as soon as the project record exists, before the source has been fetched: the project starts `queued` and reaches `ready` once its source has been transcribed. Add a language target to it for each language you want, or pass `target_language` to queue the first one here.

Creating a project incurs a minimum charge of one language: you are charged for at least one language's dubbing when the project is created, before any output exists. This charge prepays the first language target — the first target you add, or the one queued via `target_language`, consumes it — and each additional language is charged separately.

Preparation can take minutes on a long source, so we recommend passing `webhook_ids` to be notified when the project turns `ready` or `failed`, rather than polling for it.
 * @param {ElevenLabs.dubbing.BodyCreateDubbingProjectV1DubbingProjectPost} request
 * @param {ProjectClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<ElevenLabs.DubbingProjectResponse>} - Successful Response
 *
 * @throws {@link ElevenLabs.UnprocessableEntityError}
 * @throws {@link errors.ElevenLabsError}
 * @throws {@link errors.ElevenLabsTimeoutError}
 *
 * @example
 *     await client.dubbing.project.create({})
 */
  create(
    request?: ElevenLabs.dubbing.BodyCreateDubbingProjectV1DubbingProjectPost,
    requestOptions?: ProjectClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingProjectResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request?: ElevenLabs.dubbing.BodyCreateDubbingProjectV1DubbingProjectPost,
    requestOptions?: ProjectClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingProjectResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.createConfig, requestOptions);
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
        .setPath('/v1/dubbing/project')
        .setRequestSchema(bodyCreateDubbingProjectV1DubbingProjectPostRequest)
        .setRequestContentType(ContentType.MultipartFormData)
        .addResponse({
          schema: dubbingProjectResponse,
          contentType: ContentType.Json,
          status: 201,
        })
        .setDeclaredErrorStatuses([422]);
      if (request !== undefined) {
        _requestBuilder = _requestBuilder.addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.DubbingProjectResponse>(_request);
  }

  /**
   * Full project detail, including the IDs of every language target under it. To follow a project to `ready`, we recommend a `webhook_ids` subscription rather than polling this endpoint.
   * @param {string} projectId - Identifier of the dubbing project to fetch.
   * @param {ProjectClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DubbingProjectResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.project.get("projectId")
   */
  get(
    projectId: string,
    requestOptions?: ProjectClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingProjectResponse> {
    return HttpResponsePromise.fromPromise(this.__get(projectId, requestOptions));
  }
  private async __get(
    projectId: string,
    requestOptions?: ProjectClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingProjectResponse>> {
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
      .setPath('/v1/dubbing/project/{project_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: dubbingProjectResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DubbingProjectResponse>(_request);
  }

  /**
   * Delete a project, every language target under it, and their stored media and outputs. This cannot be undone, and a dub already running is still billed.
   * @param {string} projectId - Identifier of the dubbing project to delete.
   * @param {ProjectClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.project.delete("projectId")
   */
  delete(
    projectId: string,
    requestOptions?: ProjectClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__delete(projectId, requestOptions));
  }
  private async __delete(
    projectId: string,
    requestOptions?: ProjectClient.RequestOptions,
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
      .setPath('/v1/dubbing/project/{project_id}')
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
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }
}
