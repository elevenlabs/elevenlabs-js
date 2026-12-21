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
import { GetProjectsResponse, getProjectsResponse } from '../../../../../types/GetProjectsResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  BodyCreateStudioProjectV1StudioProjectsPost,
  bodyCreateStudioProjectV1StudioProjectsPostRequest,
} from '../types/BodyCreateStudioProjectV1StudioProjectsPost';
import {
  AddProjectResponseModel,
  addProjectResponseModel,
} from '../../../../../types/AddProjectResponseModel';
import {
  ProjectExtendedResponse,
  projectExtendedResponse,
} from '../../../../../types/ProjectExtendedResponse';
import { ConvertProjectsRequest, GetProjectsRequest } from './requests';
import {
  BodyUpdateStudioProjectV1StudioProjectsProjectIdPost,
  bodyUpdateStudioProjectV1StudioProjectsProjectIdPostRequest,
} from '../types/BodyUpdateStudioProjectV1StudioProjectsProjectIdPost';
import {
  EditProjectResponseModel,
  editProjectResponseModel,
} from '../../../../../types/EditProjectResponseModel';
import {
  DeleteProjectResponseModel,
  deleteProjectResponseModel,
} from '../../../../../types/DeleteProjectResponseModel';
import {
  ConvertProjectResponseModel,
  convertProjectResponseModel,
} from '../../../../../types/ConvertProjectResponseModel';
import {
  ProjectMutedTracksResponseModel,
  projectMutedTracksResponseModel,
} from '../../../../../types/ProjectMutedTracksResponseModel';
import { PronunciationDictionariesClient } from '../resources/pronunciationDictionaries/client/Client';
import { ContentClient } from '../resources/content/client/Client';
import { ChaptersClient } from '../resources/chapters/client/Client';
import { SnapshotsClient } from '../resources/snapshots/client/Client';

export declare namespace ProjectsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Projects operations.
 * Provides methods to interact with Projects-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ProjectsClient extends BaseService {
  protected _pronunciationDictionaries: PronunciationDictionariesClient | undefined;
  protected _content: ContentClient | undefined;
  protected _chapters: ChaptersClient | undefined;
  protected _snapshots: SnapshotsClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get pronunciationDictionaries(): PronunciationDictionariesClient {
    return (this._pronunciationDictionaries ??= new PronunciationDictionariesClient(this._options));
  }

  public get content(): ContentClient {
    return (this._content ??= new ContentClient(this._options));
  }

  public get chapters(): ChaptersClient {
    return (this._chapters ??= new ChaptersClient(this._options));
  }

  public get snapshots(): SnapshotsClient {
    return (this._snapshots ??= new SnapshotsClient(this._options));
  }

  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected convertConfig?: Partial<BaseClientOptions>;

  protected getMutedTracksConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for convert.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConvertConfig(config: Partial<BaseClientOptions>): this {
    this.convertConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getMutedTracks.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetMutedTracksConfig(config: Partial<BaseClientOptions>): this {
    this.getMutedTracksConfig = config;
    return this;
  }

  /**
   * Returns a list of your Studio projects with metadata.
   * @param {ProjectsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetProjectsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.list()
   */
  list(
    requestOptions?: ProjectsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetProjectsResponse> {
    return HttpResponsePromise.fromPromise(this.__list(requestOptions));
  }
  private async __list(
    requestOptions?: ProjectsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetProjectsResponse>> {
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
      .setPath('/v1/studio/projects')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getProjectsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetProjectsResponse>(_request);
  }

  /**
   * Creates a new Studio project, it can be either initialized as blank, from a document or from a URL.
   * @param {ElevenLabs.studio.BodyCreateStudioProjectV1StudioProjectsPost} request
   * @param {ProjectsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddProjectResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.create({
   *         name: "Project 1"
   *     })
   */
  create(
    request: ElevenLabs.studio.BodyCreateStudioProjectV1StudioProjectsPost,
    requestOptions?: ProjectsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddProjectResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.studio.BodyCreateStudioProjectV1StudioProjectsPost,
    requestOptions?: ProjectsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AddProjectResponseModel>> {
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
      .setPath('/v1/studio/projects')
      .setRequestSchema(bodyCreateStudioProjectV1StudioProjectsPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: addProjectResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AddProjectResponseModel>(_request);
  }

  /**
   * Returns information about a specific Studio project. This endpoint returns more detailed information about a project than `GET /v1/studio`.
   * @param {string} projectId - The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.
   * @param {ElevenLabs.studio.GetProjectsRequest} request
   * @param {ProjectsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ProjectExtendedResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.get("21m00Tcm4TlvDq8ikWAM")
   */
  get(
    projectId: string,
    request: ElevenLabs.studio.GetProjectsRequest = {},
    requestOptions?: ProjectsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ProjectExtendedResponse> {
    return HttpResponsePromise.fromPromise(this.__get(projectId, request, requestOptions));
  }
  private async __get(
    projectId: string,
    request: ElevenLabs.studio.GetProjectsRequest = {},
    requestOptions?: ProjectsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ProjectExtendedResponse>> {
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
      .setPath('/v1/studio/projects/{project_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: projectExtendedResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .addQueryParam({
        key: 'share_id',
        value: request.shareId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ProjectExtendedResponse>(_request);
  }

  /**
   * Updates the specified Studio project by setting the values of the parameters passed.
   * @param {string} projectId - The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.
   * @param {ElevenLabs.studio.BodyUpdateStudioProjectV1StudioProjectsProjectIdPost} request
   * @param {ProjectsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.EditProjectResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.update("21m00Tcm4TlvDq8ikWAM", {
   *         name: "Project 1",
   *         defaultTitleVoiceId: "21m00Tcm4TlvDq8ikWAM",
   *         defaultParagraphVoiceId: "21m00Tcm4TlvDq8ikWAM"
   *     })
   */
  update(
    projectId: string,
    request: ElevenLabs.studio.BodyUpdateStudioProjectV1StudioProjectsProjectIdPost,
    requestOptions?: ProjectsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.EditProjectResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(projectId, request, requestOptions));
  }
  private async __update(
    projectId: string,
    request: ElevenLabs.studio.BodyUpdateStudioProjectV1StudioProjectsProjectIdPost,
    requestOptions?: ProjectsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.EditProjectResponseModel>> {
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
      .setMethod('POST')
      .setPath('/v1/studio/projects/{project_id}')
      .setRequestSchema(bodyUpdateStudioProjectV1StudioProjectsProjectIdPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: editProjectResponseModel,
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
    return this.client.callWithRawResponse<ElevenLabs.EditProjectResponseModel>(_request);
  }

  /**
   * Deletes a Studio project.
   * @param {string} projectId - The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.
   * @param {ProjectsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DeleteProjectResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.delete("21m00Tcm4TlvDq8ikWAM")
   */
  delete(
    projectId: string,
    requestOptions?: ProjectsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DeleteProjectResponseModel> {
    return HttpResponsePromise.fromPromise(this.__delete(projectId, requestOptions));
  }
  private async __delete(
    projectId: string,
    requestOptions?: ProjectsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DeleteProjectResponseModel>> {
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
      .setPath('/v1/studio/projects/{project_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: deleteProjectResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DeleteProjectResponseModel>(_request);
  }

  /**
   * Starts conversion of a Studio project and all of its chapters.
   * @param {string} projectId - The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.
   * @param {ElevenLabs.studio.ConvertProjectsRequest} request
   * @param {ProjectsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ConvertProjectResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.convert("21m00Tcm4TlvDq8ikWAM")
   */
  convert(
    projectId: string,
    request: ElevenLabs.studio.ConvertProjectsRequest = {},
    requestOptions?: ProjectsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ConvertProjectResponseModel> {
    return HttpResponsePromise.fromPromise(this.__convert(projectId, request, requestOptions));
  }
  private async __convert(
    projectId: string,
    request: ElevenLabs.studio.ConvertProjectsRequest = {},
    requestOptions?: ProjectsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ConvertProjectResponseModel>> {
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
      .setPath('/v1/studio/projects/{project_id}/convert')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: convertProjectResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .addQueryParam({
        key: 'regenerate_outdated',
        value: request.regenerateOutdated,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ConvertProjectResponseModel>(_request);
  }

  /**
   * Returns a list of chapter IDs that have muted tracks in a project.
   * @param {string} projectId - The ID of the Studio project.
   * @param {ProjectsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ProjectMutedTracksResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.getMutedTracks("21m00Tcm4TlvDq8ikWAM")
   */
  getMutedTracks(
    projectId: string,
    requestOptions?: ProjectsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ProjectMutedTracksResponseModel> {
    return HttpResponsePromise.fromPromise(this.__getMutedTracks(projectId, requestOptions));
  }
  private async __getMutedTracks(
    projectId: string,
    requestOptions?: ProjectsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ProjectMutedTracksResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getMutedTracksConfig, requestOptions);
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
      .setPath('/v1/studio/projects/{project_id}/muted-tracks')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: projectMutedTracksResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ProjectMutedTracksResponseModel>(_request);
  }
}
