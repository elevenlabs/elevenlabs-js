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
  ChapterSnapshotsResponse,
  chapterSnapshotsResponse,
} from '../../../../../../../../../types/ChapterSnapshotsResponse';
import { HttpValidationError } from '../../../../../../../../../types/HttpValidationError';
import {
  ChapterSnapshotExtendedResponseModel,
  chapterSnapshotExtendedResponseModel,
} from '../../../../../../../../../types/ChapterSnapshotExtendedResponseModel';
import {
  BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost,
  v1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPostRequest,
} from '../types/BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost';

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
   * Gets information about all the snapshots of a chapter. Each snapshot can be downloaded as audio. Whenever a chapter is converted a snapshot will automatically be created.
   * @param {string} projectId - The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.
   * @param {string} chapterId - The ID of the chapter to be used. You can use the [List project chapters](/docs/api-reference/studio/get-chapters) endpoint to list all the available chapters.
   * @param {SnapshotsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ChapterSnapshotsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.chapters.snapshots.list("21m00Tcm4TlvDq8ikWAM", "21m00Tcm4TlvDq8ikWAM")
   */
  list(
    projectId: string,
    chapterId: string,
    requestOptions?: SnapshotsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ChapterSnapshotsResponse> {
    return HttpResponsePromise.fromPromise(this.__list(projectId, chapterId, requestOptions));
  }
  private async __list(
    projectId: string,
    chapterId: string,
    requestOptions?: SnapshotsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ChapterSnapshotsResponse>> {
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
      .setPath('/v1/studio/projects/{project_id}/chapters/{chapter_id}/snapshots')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: chapterSnapshotsResponse,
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
    return this.client.callWithRawResponse<ElevenLabs.ChapterSnapshotsResponse>(_request);
  }

  /**
   * Returns the chapter snapshot.
   * @param {string} projectId - The ID of the Studio project.
   * @param {string} chapterId - The ID of the chapter.
   * @param {string} chapterSnapshotId - The ID of the chapter snapshot.
   * @param {SnapshotsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ChapterSnapshotExtendedResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.chapters.snapshots.get("21m00Tcm4TlvDq8ikWAM", "21m00Tcm4TlvDq8ikWAM", "21m00Tcm4TlvDq8ikWAM")
   */
  get(
    projectId: string,
    chapterId: string,
    chapterSnapshotId: string,
    requestOptions?: SnapshotsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ChapterSnapshotExtendedResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__get(projectId, chapterId, chapterSnapshotId, requestOptions),
    );
  }
  private async __get(
    projectId: string,
    chapterId: string,
    chapterSnapshotId: string,
    requestOptions?: SnapshotsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ChapterSnapshotExtendedResponseModel>> {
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
      .setPath(
        '/v1/studio/projects/{project_id}/chapters/{chapter_id}/snapshots/{chapter_snapshot_id}',
      )
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: chapterSnapshotExtendedResponseModel,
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
      .addPathParam({
        key: 'chapter_snapshot_id',
        value: chapterSnapshotId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ChapterSnapshotExtendedResponseModel>(
      _request,
    );
  }

  /**
   * Stream the audio from a chapter snapshot. Use `GET /v1/studio/projects/{project_id}/chapters/{chapter_id}/snapshots` to return the snapshots of a chapter.
   * @param {string} projectId - The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.
   * @param {string} chapterId - The ID of the chapter to be used. You can use the [List project chapters](/docs/api-reference/studio/get-chapters) endpoint to list all the available chapters.
   * @param {string} chapterSnapshotId - The ID of the chapter snapshot to be used. You can use the [List project chapter snapshots](/docs/api-reference/studio/get-snapshots) endpoint to list all the available snapshots.
   * @param {ElevenLabs.studio.projects.chapters.BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost} request
   * @param {SnapshotsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - Streaming audio data
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.chapters.snapshots.stream("21m00Tcm4TlvDq8ikWAM", "21m00Tcm4TlvDq8ikWAM", "21m00Tcm4TlvDq8ikWAM", {})
   */
  stream(
    projectId: string,
    chapterId: string,
    chapterSnapshotId: string,
    request: ElevenLabs.studio.projects.chapters.BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost = {},
    requestOptions?: SnapshotsClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(
      this.__stream(projectId, chapterId, chapterSnapshotId, request, requestOptions),
    );
  }
  private async __stream(
    projectId: string,
    chapterId: string,
    chapterSnapshotId: string,
    request: ElevenLabs.studio.projects.chapters.BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost = {},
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
        .setPath(
          '/v1/studio/projects/{project_id}/chapters/{chapter_id}/snapshots/{chapter_snapshot_id}/stream',
        )
        .setRequestSchema(
          v1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPostRequest,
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
          key: 'chapter_id',
          value: chapterId,
        })
        .addPathParam({
          key: 'chapter_snapshot_id',
          value: chapterSnapshotId,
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
}
