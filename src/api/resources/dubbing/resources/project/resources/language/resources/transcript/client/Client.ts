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
  DubbingTargetTranscriptResponse,
  dubbingTargetTranscriptResponse,
} from '../../../../../../../../../types/DubbingTargetTranscriptResponse';
import { HttpValidationError } from '../../../../../../../../../types/HttpValidationError';
import {
  DubbingTargetSegmentUpdateRequest,
  dubbingTargetSegmentUpdateRequestRequest,
} from '../../../../../../../../../types/DubbingTargetSegmentUpdateRequest';
import {
  DubbingTargetSegmentUpdateResponse,
  dubbingTargetSegmentUpdateResponse,
} from '../../../../../../../../../types/DubbingTargetSegmentUpdateResponse';
import {
  DubbingBulkTargetSegmentUpdateRequest,
  dubbingBulkTargetSegmentUpdateRequestRequest,
} from '../types/DubbingBulkTargetSegmentUpdateRequest';
import {
  DubbingBulkTargetSegmentUpdateResponse,
  dubbingBulkTargetSegmentUpdateResponse,
} from '../../../../../../../../../types/DubbingBulkTargetSegmentUpdateResponse';
import {
  BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost,
  dubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePostRequest,
} from '../types/BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost';
import {
  DubbingRegenerateResponse,
  dubbingRegenerateResponse,
} from '../../../../../../../../../types/DubbingRegenerateResponse';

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

  protected updateSegmentsConfig?: Partial<BaseClientOptions>;

  protected regenerateConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for updateSegments.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateSegmentsConfig(config: Partial<BaseClientOptions>): this {
    this.updateSegmentsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for regenerate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRegenerateConfig(config: Partial<BaseClientOptions>): this {
    this.regenerateConfig = config;
    return this;
  }

  /**
   * A language target's transcript: source segments with their translations. Available once the target has produced an output. Returns a conflict while the target is still on its first dub, since it has no translations to return yet.
   * @param {string} projectId - Identifier of the dubbing project.
   * @param {string} languageId - Identifier of the language target.
   * @param {TranscriptClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DubbingTargetTranscriptResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.project.language.transcript.get("projectId", "languageId")
   */
  get(
    projectId: string,
    languageId: string,
    requestOptions?: TranscriptClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingTargetTranscriptResponse> {
    return HttpResponsePromise.fromPromise(this.__get(projectId, languageId, requestOptions));
  }
  private async __get(
    projectId: string,
    languageId: string,
    requestOptions?: TranscriptClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingTargetTranscriptResponse>> {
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
      .setPath('/v1/dubbing/project/{project_id}/language/{language_id}/transcript')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: dubbingTargetTranscriptResponse,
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
    return this.client.callWithRawResponse<ElevenLabs.DubbingTargetTranscriptResponse>(_request);
  }

  /**
   * Enterprise only. Edit a segment's translation for a language target. Omitted fields are left unchanged; an explicit null clears the field. Bumps the target's `revision` and marks it `stale` if it had already completed. The source transcript and the project's other languages are untouched, and no audio changes until you regenerate the target.
   * @param {string} projectId - Identifier of the dubbing project.
   * @param {string} languageId - Identifier of the language target.
   * @param {string} segmentId - Identifier of the segment to edit.
   * @param {ElevenLabs.DubbingTargetSegmentUpdateRequest} request
   * @param {TranscriptClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DubbingTargetSegmentUpdateResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.project.language.transcript.updateSegment("projectId", "languageId", "segmentId", {})
   */
  updateSegment(
    projectId: string,
    languageId: string,
    segmentId: string,
    request: ElevenLabs.DubbingTargetSegmentUpdateRequest = {},
    requestOptions?: TranscriptClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingTargetSegmentUpdateResponse> {
    return HttpResponsePromise.fromPromise(
      this.__updateSegment(projectId, languageId, segmentId, request, requestOptions),
    );
  }
  private async __updateSegment(
    projectId: string,
    languageId: string,
    segmentId: string,
    request: ElevenLabs.DubbingTargetSegmentUpdateRequest = {},
    requestOptions?: TranscriptClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingTargetSegmentUpdateResponse>> {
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
      .setPath(
        '/v1/dubbing/project/{project_id}/language/{language_id}/transcript/segment/{segment_id}',
      )
      .setRequestSchema(dubbingTargetSegmentUpdateRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: dubbingTargetSegmentUpdateResponse,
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
      .addPathParam({
        key: 'segment_id',
        value: segmentId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DubbingTargetSegmentUpdateResponse>(_request);
  }

  /**
   * Enterprise only. Edit several segments' translations for a language target in one atomic request: every edit applies or none does. Bumps the target's `revision` and marks it `stale` if it had already completed. The source transcript and the project's other languages are untouched, and no audio changes until you regenerate the target.
   * @param {string} projectId - Identifier of the dubbing project.
   * @param {string} languageId - Identifier of the language target.
   * @param {ElevenLabs.dubbing.project.language.DubbingBulkTargetSegmentUpdateRequest} request
   * @param {TranscriptClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DubbingBulkTargetSegmentUpdateResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.project.language.transcript.updateSegments("projectId", "languageId", {
   *         segments: {
   *             segments: {}
   *         }
   *     })
   */
  updateSegments(
    projectId: string,
    languageId: string,
    request: ElevenLabs.dubbing.project.language.DubbingBulkTargetSegmentUpdateRequest,
    requestOptions?: TranscriptClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingBulkTargetSegmentUpdateResponse> {
    return HttpResponsePromise.fromPromise(
      this.__updateSegments(projectId, languageId, request, requestOptions),
    );
  }
  private async __updateSegments(
    projectId: string,
    languageId: string,
    request: ElevenLabs.dubbing.project.language.DubbingBulkTargetSegmentUpdateRequest,
    requestOptions?: TranscriptClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingBulkTargetSegmentUpdateResponse>> {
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
      .setPath('/v1/dubbing/project/{project_id}/language/{language_id}/transcript/segments')
      .setRequestSchema(dubbingBulkTargetSegmentUpdateRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: dubbingBulkTargetSegmentUpdateResponse,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DubbingBulkTargetSegmentUpdateResponse>(
      _request,
    );
  }

  /**
   * Enterprise only. Re-dub a target from its edited transcript, re-synthesizing only the edited regions plus any segments named in `segment_ids` (charged like a generation, less the free-regeneration allowance). Name unedited segments in `segment_ids` to get a fresh take of them. Accepted asynchronously: the target returns to `processing` and sends a `dubbing_language_completed` event to the project's `webhook_ids` when the re-dub lands, carrying the new output URLs. Returns a conflict when the target has no edits to apply and no `segment_ids` are given — nothing is dispatched and nothing is charged.
   * @param {string} projectId - Identifier of the dubbing project.
   * @param {string} languageId - Identifier of the language target.
   * @param {ElevenLabs.dubbing.project.language.BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost} request
   * @param {TranscriptClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DubbingRegenerateResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.project.language.transcript.regenerate("projectId", "languageId", {})
   */
  regenerate(
    projectId: string,
    languageId: string,
    request: ElevenLabs.dubbing.project.language.BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost = {},
    requestOptions?: TranscriptClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingRegenerateResponse> {
    return HttpResponsePromise.fromPromise(
      this.__regenerate(projectId, languageId, request, requestOptions),
    );
  }
  private async __regenerate(
    projectId: string,
    languageId: string,
    request: ElevenLabs.dubbing.project.language.BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost = {},
    requestOptions?: TranscriptClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingRegenerateResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.regenerateConfig, requestOptions);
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
        .setPath('/v1/dubbing/project/{project_id}/language/{language_id}/transcript/regenerate')
        .setRequestSchema(
          dubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePostRequest,
        )
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: dubbingRegenerateResponse,
          contentType: ContentType.Json,
          status: 202,
        })
        .setDeclaredErrorStatuses([422])
        .addPathParam({
          key: 'project_id',
          value: projectId,
        })
        .addPathParam({
          key: 'language_id',
          value: languageId,
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.DubbingRegenerateResponse>(_request);
  }
}
