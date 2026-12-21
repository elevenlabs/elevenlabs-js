import * as core from '../../../../core';
import type * as ElevenLabs from '../../..';
import { BaseService } from '../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../http/types';
import { RequestBuilder } from '../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../http/serialization/base-serializer';
import { ElevenLabsError } from '../../../../http/errors/throwable-error';
import { HttpResponsePromise, WithRawResponse } from '../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { ElevenLabsEnvironment } from '../../../../http/environment';
import {
  BodyCreateLipsyncJobV1LipsyncPost,
  bodyCreateLipsyncJobV1LipsyncPostRequest,
} from '../types/BodyCreateLipsyncJobV1LipsyncPost';
import { LipsyncResponse, lipsyncResponse } from '../../../types/LipsyncResponse';
import { HttpValidationError } from '../../../types/HttpValidationError';

export declare namespace LipsyncClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Lipsync operations.
 * Provides methods to interact with Lipsync-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class LipsyncClient extends BaseService {
  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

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
 * Create a lipsync job, which re-renders the speakers' lip movements in a video to match an audio track: the video's own audio, or separately supplied audio (`audio_file` or `audio_url`) that replaces it.
Returns as soon as the job exists, before the media has been fetched. The job starts `preparing`, is `queued` until a lipsync worker picks it up, then `processing`; fetch it until it is `completed`, when `outputs.synced_video` holds the lipsynced video, `rejected` if the source can't be lipsynced, or `failed`.

The video can be at most 60 minutes long. The lipsynced video keeps the source's resolution, up to 4K. Videos above 1080p can be at most 15 minutes long. A workspace can have at most 2 jobs in progress at once, or 5 on an enterprise plan.
 * @param {ElevenLabs.BodyCreateLipsyncJobV1LipsyncPost} request
 * @param {LipsyncClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<ElevenLabs.LipsyncResponse>} - Successful Response
 *
 * @throws {@link ElevenLabs.UnprocessableEntityError}
 * @throws {@link errors.ElevenLabsError}
 * @throws {@link errors.ElevenLabsTimeoutError}
 *
 * @example
 *     await client.lipsync.create({})
 */
  create(
    request?: ElevenLabs.BodyCreateLipsyncJobV1LipsyncPost,
    requestOptions?: LipsyncClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.LipsyncResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request?: ElevenLabs.BodyCreateLipsyncJobV1LipsyncPost,
    requestOptions?: LipsyncClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.LipsyncResponse>> {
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
        .setPath('/v1/lipsync')
        .setRequestSchema(bodyCreateLipsyncJobV1LipsyncPostRequest)
        .setRequestContentType(ContentType.MultipartFormData)
        .addResponse({
          schema: lipsyncResponse,
          contentType: ContentType.Json,
          status: 202,
        })
        .setDeclaredErrorStatuses([422]);
      if (request !== undefined) {
        _requestBuilder = _requestBuilder.addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.LipsyncResponse>(_request);
  }

  /**
   * Get a lipsync job's status. Once it is `completed`, `outputs.synced_video` holds a signed download URL for the lipsynced video; if it `failed` or was `rejected`, `error` says why.
   * @param {string} lipsyncId - Identifier of the lipsync job to fetch.
   * @param {LipsyncClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.LipsyncResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.lipsync.get("lipsyncId")
   */
  get(
    lipsyncId: string,
    requestOptions?: LipsyncClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.LipsyncResponse> {
    return HttpResponsePromise.fromPromise(this.__get(lipsyncId, requestOptions));
  }
  private async __get(
    lipsyncId: string,
    requestOptions?: LipsyncClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.LipsyncResponse>> {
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
      .setPath('/v1/lipsync/{lipsync_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: lipsyncResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'lipsync_id',
        value: lipsyncId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.LipsyncResponse>(_request);
  }

  /**
   * Delete a lipsync job and all of its media, including the lipsynced video. The job can no longer be fetched.
   * @param {string} lipsyncId - Identifier of the lipsync job to delete.
   * @param {LipsyncClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.lipsync.delete("lipsyncId")
   */
  delete(
    lipsyncId: string,
    requestOptions?: LipsyncClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__delete(lipsyncId, requestOptions));
  }
  private async __delete(
    lipsyncId: string,
    requestOptions?: LipsyncClient.RequestOptions,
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
      .setPath('/v1/lipsync/{lipsync_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 204,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'lipsync_id',
        value: lipsyncId,
      })
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }
}
