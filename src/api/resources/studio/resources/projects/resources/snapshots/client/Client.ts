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
  ProjectSnapshotsResponse,
  projectSnapshotsResponse,
} from '../../../../../../../types/ProjectSnapshotsResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import {
  ProjectSnapshotExtendedResponseModel,
  projectSnapshotExtendedResponseModel,
} from '../../../../../../../types/ProjectSnapshotExtendedResponseModel';
import {
  BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost,
  studioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPostRequest,
} from '../types/BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost';

export declare namespace SnapshotsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Snapshots operations.
 * Provides methods to interact with Snapshots-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SnapshotsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected streamConfig?: Partial<BaseClientOptions>;

  protected streamArchiveConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for get.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetConfig(config: Partial<BaseClientOptions>): this {
    this.getConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for stream.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setStreamConfig(config: Partial<BaseClientOptions>): this {
    this.streamConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for streamArchive.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setStreamArchiveConfig(config: Partial<BaseClientOptions>): this {
    this.streamArchiveConfig = config;
    return this;
  }

  /**
   * Retrieves a list of snapshots for a Studio project.
   * @param {string} projectId - The ID of the Studio project.
   * @param {SnapshotsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ProjectSnapshotsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.snapshots.list("21m00Tcm4TlvDq8ikWAM")
   */
  list(
    projectId: string,
    requestOptions?: SnapshotsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ProjectSnapshotsResponse> {
    return HttpResponsePromise.fromPromise(this.__list(projectId, requestOptions));
  }
  private async __list(
    projectId: string,
    requestOptions?: SnapshotsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ProjectSnapshotsResponse>> {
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
      .setPath('/v1/studio/projects/{project_id}/snapshots')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: projectSnapshotsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ProjectSnapshotsResponse>(_request);
  }

  /**
   * Returns the project snapshot.
   * @param {string} projectId - The ID of the Studio project.
   * @param {string} projectSnapshotId - The ID of the Studio project snapshot.
   * @param {SnapshotsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ProjectSnapshotExtendedResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.snapshots.get("21m00Tcm4TlvDq8ikWAM", "21m00Tcm4TlvDq8ikWAM")
   */
  get(
    projectId: string,
    projectSnapshotId: string,
    requestOptions?: SnapshotsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ProjectSnapshotExtendedResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__get(projectId, projectSnapshotId, requestOptions),
    );
  }
  private async __get(
    projectId: string,
    projectSnapshotId: string,
    requestOptions?: SnapshotsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ProjectSnapshotExtendedResponseModel>> {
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
      .setPath('/v1/studio/projects/{project_id}/snapshots/{project_snapshot_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: projectSnapshotExtendedResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .addPathParam({
        key: 'project_snapshot_id',
        value: projectSnapshotId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ProjectSnapshotExtendedResponseModel>(
      _request,
    );
  }

  /**
   * Stream the audio from a Studio project snapshot.
   * @param {string} projectId - The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.
   * @param {string} projectSnapshotId - The ID of the Studio project snapshot.
   * @param {ElevenLabs.studio.projects.BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost} request
   * @param {SnapshotsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.snapshots.stream("21m00Tcm4TlvDq8ikWAM", "21m00Tcm4TlvDq8ikWAM", {})
   */
  stream(
    projectId: string,
    projectSnapshotId: string,
    request: ElevenLabs.studio.projects.BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost = {},
    requestOptions?: SnapshotsClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(
      this.__stream(projectId, projectSnapshotId, request, requestOptions),
    );
  }
  private async __stream(
    projectId: string,
    projectSnapshotId: string,
    request: ElevenLabs.studio.projects.BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost = {},
    requestOptions?: SnapshotsClient.RequestOptions,
  ): Promise<WithRawResponse<ReadableStream<Uint8Array>>> {
    const resolvedConfig = this.getResolvedConfig(this.streamConfig, requestOptions);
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
        .setPath('/v1/studio/projects/{project_id}/snapshots/{project_snapshot_id}/stream')
        .setRequestSchema(
          studioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPostRequest,
        )
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: core.serialization.unknown(),
          contentType: ContentType.Binary,
          status: 200,
        })
        .setDeclaredErrorStatuses([422])
        .addPathParam({
          key: 'project_id',
          value: projectId,
        })
        .addPathParam({
          key: 'project_snapshot_id',
          value: projectSnapshotId,
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }

  /**
   * Returns a compressed archive of the Studio project's audio.
   * @param {string} projectId - The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.
   * @param {string} projectSnapshotId - The ID of the Studio project snapshot.
   * @param {SnapshotsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - Streaming archive data
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.snapshots.streamArchive("21m00Tcm4TlvDq8ikWAM", "21m00Tcm4TlvDq8ikWAM")
   */
  streamArchive(
    projectId: string,
    projectSnapshotId: string,
    requestOptions?: SnapshotsClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(
      this.__streamArchive(projectId, projectSnapshotId, requestOptions),
    );
  }
  private async __streamArchive(
    projectId: string,
    projectSnapshotId: string,
    requestOptions?: SnapshotsClient.RequestOptions,
  ): Promise<WithRawResponse<ReadableStream<Uint8Array>>> {
    const resolvedConfig = this.getResolvedConfig(this.streamArchiveConfig, requestOptions);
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
      .setPath('/v1/studio/projects/{project_id}/snapshots/{project_snapshot_id}/archive')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Binary,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .addPathParam({
        key: 'project_snapshot_id',
        value: projectSnapshotId,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }
}
