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
  ConvertChapterResponseModel,
  convertChapterResponseModel,
} from '../../../../../../../types/ConvertChapterResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { ConvertChaptersRequest } from './requests';
import {
  GetChaptersResponse,
  getChaptersResponse,
} from '../../../../../../../types/GetChaptersResponse';
import {
  BodyCreateChapterV1StudioProjectsProjectIdChaptersPost,
  bodyCreateChapterV1StudioProjectsProjectIdChaptersPostRequest,
} from '../types/BodyCreateChapterV1StudioProjectsProjectIdChaptersPost';
import {
  AddChapterResponseModel,
  addChapterResponseModel,
} from '../../../../../../../types/AddChapterResponseModel';
import {
  ChapterWithContentResponseModel,
  chapterWithContentResponseModel,
} from '../../../../../../../types/ChapterWithContentResponseModel';
import {
  BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost,
  bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostRequest,
} from '../types/BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost';
import {
  EditChapterResponseModel,
  editChapterResponseModel,
} from '../../../../../../../types/EditChapterResponseModel';
import {
  DeleteChapterResponseModel,
  deleteChapterResponseModel,
} from '../../../../../../../types/DeleteChapterResponseModel';
import { SnapshotsClient } from '../resources/snapshots/client/Client';

export declare namespace ChaptersClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Chapters operations.
 * Provides methods to interact with Chapters-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ChaptersClient extends BaseService {
  protected _snapshots: SnapshotsClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get snapshots(): SnapshotsClient {
    return (this._snapshots ??= new SnapshotsClient(this._options));
  }

  protected convertConfig?: Partial<BaseClientOptions>;

  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for convert.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConvertConfig(config: Partial<BaseClientOptions>): this {
    this.convertConfig = config;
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
   * Starts conversion of a specific chapter.
   * @param {string} projectId - The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.
   * @param {string} chapterId - The ID of the chapter to be used. You can use the [List project chapters](/docs/api-reference/studio/get-chapters) endpoint to list all the available chapters.
   * @param {ElevenLabs.studio.projects.ConvertChaptersRequest} request
   * @param {ChaptersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ConvertChapterResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.chapters.convert("21m00Tcm4TlvDq8ikWAM", "21m00Tcm4TlvDq8ikWAM")
   */
  convert(
    projectId: string,
    chapterId: string,
    request: ElevenLabs.studio.projects.ConvertChaptersRequest = {},
    requestOptions?: ChaptersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ConvertChapterResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__convert(projectId, chapterId, request, requestOptions),
    );
  }
  private async __convert(
    projectId: string,
    chapterId: string,
    request: ElevenLabs.studio.projects.ConvertChaptersRequest = {},
    requestOptions?: ChaptersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ConvertChapterResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.convertConfig, requestOptions);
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
      .setPath('/v1/studio/projects/{project_id}/chapters/{chapter_id}/convert')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: convertChapterResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .addPathParam({
        key: 'chapter_id',
        value: chapterId,
      })
      .addQueryParam({
        key: 'regenerate_outdated',
        value: request.regenerateOutdated,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ConvertChapterResponseModel>(_request);
  }

  /**
   * Returns a list of a Studio project's chapters.
   * @param {string} projectId - The ID of the Studio project.
   * @param {ChaptersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetChaptersResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.chapters.list("21m00Tcm4TlvDq8ikWAM")
   */
  list(
    projectId: string,
    requestOptions?: ChaptersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetChaptersResponse> {
    return HttpResponsePromise.fromPromise(this.__list(projectId, requestOptions));
  }
  private async __list(
    projectId: string,
    requestOptions?: ChaptersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetChaptersResponse>> {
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
      .setPath('/v1/studio/projects/{project_id}/chapters')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getChaptersResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetChaptersResponse>(_request);
  }

  /**
   * Creates a new chapter either as blank or from a URL.
   * @param {string} projectId - The ID of the Studio project.
   * @param {ElevenLabs.studio.projects.BodyCreateChapterV1StudioProjectsProjectIdChaptersPost} request
   * @param {ChaptersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddChapterResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.chapters.create("21m00Tcm4TlvDq8ikWAM", {
   *         name: "Chapter 1"
   *     })
   */
  create(
    projectId: string,
    request: ElevenLabs.studio.projects.BodyCreateChapterV1StudioProjectsProjectIdChaptersPost,
    requestOptions?: ChaptersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddChapterResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(projectId, request, requestOptions));
  }
  private async __create(
    projectId: string,
    request: ElevenLabs.studio.projects.BodyCreateChapterV1StudioProjectsProjectIdChaptersPost,
    requestOptions?: ChaptersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AddChapterResponseModel>> {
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
      .setPath('/v1/studio/projects/{project_id}/chapters')
      .setRequestSchema(bodyCreateChapterV1StudioProjectsProjectIdChaptersPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: addChapterResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AddChapterResponseModel>(_request);
  }

  /**
   * Returns information about a specific chapter.
   * @param {string} projectId - The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.
   * @param {string} chapterId - The ID of the chapter to be used. You can use the [List project chapters](/docs/api-reference/studio/get-chapters) endpoint to list all the available chapters.
   * @param {ChaptersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ChapterWithContentResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.chapters.get("21m00Tcm4TlvDq8ikWAM", "21m00Tcm4TlvDq8ikWAM")
   */
  get(
    projectId: string,
    chapterId: string,
    requestOptions?: ChaptersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ChapterWithContentResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(projectId, chapterId, requestOptions));
  }
  private async __get(
    projectId: string,
    chapterId: string,
    requestOptions?: ChaptersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ChapterWithContentResponseModel>> {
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
      .setPath('/v1/studio/projects/{project_id}/chapters/{chapter_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: chapterWithContentResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .addPathParam({
        key: 'chapter_id',
        value: chapterId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ChapterWithContentResponseModel>(_request);
  }

  /**
   * Updates a chapter.
   * @param {string} projectId - The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.
   * @param {string} chapterId - The ID of the chapter to be used. You can use the [List project chapters](/docs/api-reference/studio/get-chapters) endpoint to list all the available chapters.
   * @param {ElevenLabs.studio.projects.BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost} request
   * @param {ChaptersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.EditChapterResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.chapters.update("21m00Tcm4TlvDq8ikWAM", "21m00Tcm4TlvDq8ikWAM", {})
   */
  update(
    projectId: string,
    chapterId: string,
    request: ElevenLabs.studio.projects.BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost = {},
    requestOptions?: ChaptersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.EditChapterResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__update(projectId, chapterId, request, requestOptions),
    );
  }
  private async __update(
    projectId: string,
    chapterId: string,
    request: ElevenLabs.studio.projects.BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost = {},
    requestOptions?: ChaptersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.EditChapterResponseModel>> {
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
        .setMethod('POST')
        .setPath('/v1/studio/projects/{project_id}/chapters/{chapter_id}')
        .setRequestSchema(bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostRequest)
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: editChapterResponseModel,
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([422])
        .addPathParam({
          key: 'project_id',
          value: projectId,
        })
        .addPathParam({
          key: 'chapter_id',
          value: chapterId,
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.EditChapterResponseModel>(_request);
  }

  /**
   * Deletes a chapter.
   * @param {string} projectId - The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.
   * @param {string} chapterId - The ID of the chapter to be used. You can use the [List project chapters](/docs/api-reference/studio/get-chapters) endpoint to list all the available chapters.
   * @param {ChaptersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DeleteChapterResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.chapters.delete("21m00Tcm4TlvDq8ikWAM", "21m00Tcm4TlvDq8ikWAM")
   */
  delete(
    projectId: string,
    chapterId: string,
    requestOptions?: ChaptersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DeleteChapterResponseModel> {
    return HttpResponsePromise.fromPromise(this.__delete(projectId, chapterId, requestOptions));
  }
  private async __delete(
    projectId: string,
    chapterId: string,
    requestOptions?: ChaptersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DeleteChapterResponseModel>> {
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
      .setPath('/v1/studio/projects/{project_id}/chapters/{chapter_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: deleteChapterResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .addPathParam({
        key: 'chapter_id',
        value: chapterId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DeleteChapterResponseModel>(_request);
  }
}
