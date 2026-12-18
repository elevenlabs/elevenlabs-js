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
  DubbingSourceTranscriptResponse,
  dubbingSourceTranscriptResponse,
} from '../../../../../../../types/DubbingSourceTranscriptResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import {
  DubbingSegmentUpdateRequest,
  dubbingSegmentUpdateRequestRequest,
} from '../../../../../../../types/DubbingSegmentUpdateRequest';
import {
  DubbingSourceSegmentUpdateResponse,
  dubbingSourceSegmentUpdateResponse,
} from '../../../../../../../types/DubbingSourceSegmentUpdateResponse';
import {
  DubbingTranscriptRevisionResponse,
  dubbingTranscriptRevisionResponse,
} from '../../../../../../../types/DubbingTranscriptRevisionResponse';
import {
  DubbingBulkSegmentUpdateRequest,
  dubbingBulkSegmentUpdateRequestRequest,
} from '../types/DubbingBulkSegmentUpdateRequest';
import {
  DubbingBulkSourceSegmentUpdateResponse,
  dubbingBulkSourceSegmentUpdateResponse,
} from '../../../../../../../types/DubbingBulkSourceSegmentUpdateResponse';
import {
  DubbingSegmentCreateRequest,
  dubbingSegmentCreateRequestRequest,
} from '../types/DubbingSegmentCreateRequest';

export declare namespace TranscriptClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Transcript operations.
 * Provides methods to interact with Transcript-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TranscriptClient extends BaseService {
  protected getConfig?: Partial<BaseClientOptions>;

  protected updateSegmentConfig?: Partial<BaseClientOptions>;

  protected deleteSegmentConfig?: Partial<BaseClientOptions>;

  protected updateSegmentsConfig?: Partial<BaseClientOptions>;

  protected createSegmentConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for updateSegment.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateSegmentConfig(config: Partial<BaseClientOptions>): this {
    this.updateSegmentConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for deleteSegment.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteSegmentConfig(config: Partial<BaseClientOptions>): this {
    this.deleteSegmentConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for updateSegments.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateSegmentsConfig(config: Partial<BaseClientOptions>): this {
    this.updateSegmentsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for createSegment.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateSegmentConfig(config: Partial<BaseClientOptions>): this {
    this.createSegmentConfig = config;
    return this;
  }

  /**
   * The project's source transcript, as editable segments. Available once the project is `ready`.
   * @param {string} projectId - Identifier of the dubbing project.
   * @param {TranscriptClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DubbingSourceTranscriptResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.project.transcript.get("projectId")
   */
  get(
    projectId: string,
    requestOptions?: TranscriptClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingSourceTranscriptResponse> {
    return HttpResponsePromise.fromPromise(this.__get(projectId, requestOptions));
  }
  private async __get(
    projectId: string,
    requestOptions?: TranscriptClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingSourceTranscriptResponse>> {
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
      .setPath('/v1/dubbing/project/{project_id}/transcript')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: dubbingSourceTranscriptResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DubbingSourceTranscriptResponse>(_request);
  }

  /**
   * Enterprise only. Edit a source segment's text, speaker, or timing. Omitted fields are left unchanged. Bumps the project's `revision`, discards the affected translations in every language target, and marks any target that had already completed `stale`. No audio changes until you regenerate a target.
   * @param {string} projectId - Identifier of the dubbing project.
   * @param {string} segmentId - Identifier of the segment to edit.
   * @param {ElevenLabs.DubbingSegmentUpdateRequest} request
   * @param {TranscriptClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DubbingSourceSegmentUpdateResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.project.transcript.updateSegment("projectId", "segmentId", {})
   */
  updateSegment(
    projectId: string,
    segmentId: string,
    request: ElevenLabs.DubbingSegmentUpdateRequest = {},
    requestOptions?: TranscriptClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingSourceSegmentUpdateResponse> {
    return HttpResponsePromise.fromPromise(
      this.__updateSegment(projectId, segmentId, request, requestOptions),
    );
  }
  private async __updateSegment(
    projectId: string,
    segmentId: string,
    request: ElevenLabs.DubbingSegmentUpdateRequest = {},
    requestOptions?: TranscriptClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingSourceSegmentUpdateResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.updateSegmentConfig, requestOptions);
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
      .setPath('/v1/dubbing/project/{project_id}/transcript/segment/{segment_id}')
      .setRequestSchema(dubbingSegmentUpdateRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: dubbingSourceSegmentUpdateResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .addPathParam({
        key: 'segment_id',
        value: segmentId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DubbingSourceSegmentUpdateResponse>(_request);
  }

  /**
   * Enterprise only. Remove a source segment from the transcript so it is no longer dubbed. Bumps the project's `revision`, discards the affected translations in every language target, and marks any target that had already completed `stale`. No audio changes until you regenerate a target.
   * @param {string} projectId - Identifier of the dubbing project.
   * @param {string} segmentId - Identifier of the segment to remove.
   * @param {TranscriptClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DubbingTranscriptRevisionResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.project.transcript.deleteSegment("projectId", "segmentId")
   */
  deleteSegment(
    projectId: string,
    segmentId: string,
    requestOptions?: TranscriptClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingTranscriptRevisionResponse> {
    return HttpResponsePromise.fromPromise(
      this.__deleteSegment(projectId, segmentId, requestOptions),
    );
  }
  private async __deleteSegment(
    projectId: string,
    segmentId: string,
    requestOptions?: TranscriptClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingTranscriptRevisionResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.deleteSegmentConfig, requestOptions);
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
      .setPath('/v1/dubbing/project/{project_id}/transcript/segment/{segment_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: dubbingTranscriptRevisionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .addPathParam({
        key: 'segment_id',
        value: segmentId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DubbingTranscriptRevisionResponse>(_request);
  }

  /**
   * Enterprise only. Edit several source segments' text, speaker, or timing in one atomic request: every edit applies or none does. Bumps the project's `revision`, discards the affected translations in every language target, and marks any target that had already completed `stale`. No audio changes until you regenerate a target.
   * @param {string} projectId - Identifier of the dubbing project.
   * @param {ElevenLabs.dubbing.project.DubbingBulkSegmentUpdateRequest} request
   * @param {TranscriptClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DubbingBulkSourceSegmentUpdateResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.project.transcript.updateSegments("projectId", {
   *         segments: {
   *             segments: {}
   *         }
   *     })
   */
  updateSegments(
    projectId: string,
    request: ElevenLabs.dubbing.project.DubbingBulkSegmentUpdateRequest,
    requestOptions?: TranscriptClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingBulkSourceSegmentUpdateResponse> {
    return HttpResponsePromise.fromPromise(
      this.__updateSegments(projectId, request, requestOptions),
    );
  }
  private async __updateSegments(
    projectId: string,
    request: ElevenLabs.dubbing.project.DubbingBulkSegmentUpdateRequest,
    requestOptions?: TranscriptClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingBulkSourceSegmentUpdateResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.updateSegmentsConfig, requestOptions);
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
      .setPath('/v1/dubbing/project/{project_id}/transcript/segments')
      .setRequestSchema(dubbingBulkSegmentUpdateRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: dubbingBulkSourceSegmentUpdateResponse,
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
    return this.client.callWithRawResponse<ElevenLabs.DubbingBulkSourceSegmentUpdateResponse>(
      _request,
    );
  }

  /**
   * Enterprise only. Add a new source segment to the transcript. Its span must lie within the source media, last between 0.1 and 25 seconds, and not overlap another segment by the same speaker. Bumps the project's `revision`, discards the affected translations in every language target, and marks any target that had already completed `stale`. No audio changes until you regenerate a target.
   * @param {string} projectId - Identifier of the dubbing project.
   * @param {ElevenLabs.dubbing.project.DubbingSegmentCreateRequest} request
   * @param {TranscriptClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DubbingSourceSegmentUpdateResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.project.transcript.createSegment("projectId", {
   *         text: "text",
   *         speakerId: "speakerId",
   *         startS: 1,
   *         endS: 1
   *     })
   */
  createSegment(
    projectId: string,
    request: ElevenLabs.dubbing.project.DubbingSegmentCreateRequest,
    requestOptions?: TranscriptClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingSourceSegmentUpdateResponse> {
    return HttpResponsePromise.fromPromise(
      this.__createSegment(projectId, request, requestOptions),
    );
  }
  private async __createSegment(
    projectId: string,
    request: ElevenLabs.dubbing.project.DubbingSegmentCreateRequest,
    requestOptions?: TranscriptClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingSourceSegmentUpdateResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.createSegmentConfig, requestOptions);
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
      .setPath('/v1/dubbing/project/{project_id}/transcript/segment')
      .setRequestSchema(dubbingSegmentCreateRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: dubbingSourceSegmentUpdateResponse,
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
    return this.client.callWithRawResponse<ElevenLabs.DubbingSourceSegmentUpdateResponse>(_request);
  }
}
