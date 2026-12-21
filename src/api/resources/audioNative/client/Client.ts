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
  BodyCreatesAudioNativeEnabledProjectV1AudioNativePost,
  bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest,
} from '../types/BodyCreatesAudioNativeEnabledProjectV1AudioNativePost';
import {
  AudioNativeCreateProjectResponseModel,
  audioNativeCreateProjectResponseModel,
} from '../../../types/AudioNativeCreateProjectResponseModel';
import { HttpValidationError } from '../../../types/HttpValidationError';
import {
  GetAudioNativeProjectSettingsResponseModel,
  getAudioNativeProjectSettingsResponseModel,
} from '../../../types/GetAudioNativeProjectSettingsResponseModel';
import {
  BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost,
  bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPostRequest,
} from '../types/BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost';
import {
  AudioNativeEditContentResponseModel,
  audioNativeEditContentResponseModel,
} from '../../../types/AudioNativeEditContentResponseModel';
import {
  BodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost,
  bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPostRequest,
} from '../types/BodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost';

export declare namespace AudioNativeClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for AudioNative operations.
 * Provides methods to interact with AudioNative-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AudioNativeClient extends BaseService {
  protected createConfig?: Partial<BaseClientOptions>;

  protected getSettingsConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected updateContentFromUrlConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for getSettings.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetSettingsConfig(config: Partial<BaseClientOptions>): this {
    this.getSettingsConfig = config;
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
   * Sets method-level configuration for updateContentFromUrl.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateContentFromUrlConfig(config: Partial<BaseClientOptions>): this {
    this.updateContentFromUrlConfig = config;
    return this;
  }

  /**
   * Creates Audio Native enabled project, optionally starts conversion and returns project ID and embeddable HTML snippet.
   * @param {ElevenLabs.BodyCreatesAudioNativeEnabledProjectV1AudioNativePost} request
   * @param {AudioNativeClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AudioNativeCreateProjectResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.audioNative.create({
   *         name: "name"
   *     })
   */
  create(
    request: ElevenLabs.BodyCreatesAudioNativeEnabledProjectV1AudioNativePost,
    requestOptions?: AudioNativeClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AudioNativeCreateProjectResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.BodyCreatesAudioNativeEnabledProjectV1AudioNativePost,
    requestOptions?: AudioNativeClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AudioNativeCreateProjectResponseModel>> {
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
      .setPath('/v1/audio-native')
      .setRequestSchema(bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: audioNativeCreateProjectResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AudioNativeCreateProjectResponseModel>(
      _request,
    );
  }

  /**
   * Get player settings for the specific project.
   * @param {string} projectId - The ID of the Studio project.
   * @param {AudioNativeClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetAudioNativeProjectSettingsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.audioNative.getSettings("21m00Tcm4TlvDq8ikWAM")
   */
  getSettings(
    projectId: string,
    requestOptions?: AudioNativeClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetAudioNativeProjectSettingsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__getSettings(projectId, requestOptions));
  }
  private async __getSettings(
    projectId: string,
    requestOptions?: AudioNativeClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetAudioNativeProjectSettingsResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getSettingsConfig, requestOptions);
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
      .setPath('/v1/audio-native/{project_id}/settings')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getAudioNativeProjectSettingsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetAudioNativeProjectSettingsResponseModel>(
      _request,
    );
  }

  /**
   * Updates content for the specific AudioNative Project.
   * @param {string} projectId - The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.
   * @param {ElevenLabs.BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost} request
   * @param {AudioNativeClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AudioNativeEditContentResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.audioNative.update("21m00Tcm4TlvDq8ikWAM", {})
   */
  update(
    projectId: string,
    request?: ElevenLabs.BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost,
    requestOptions?: AudioNativeClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AudioNativeEditContentResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(projectId, request, requestOptions));
  }
  private async __update(
    projectId: string,
    request?: ElevenLabs.BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost,
    requestOptions?: AudioNativeClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AudioNativeEditContentResponseModel>> {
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
        .setPath('/v1/audio-native/{project_id}/content')
        .setRequestSchema(
          bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPostRequest,
        )
        .setRequestContentType(ContentType.MultipartFormData)
        .addResponse({
          schema: audioNativeEditContentResponseModel,
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([422])
        .addPathParam({
          key: 'project_id',
          value: projectId,
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder.addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.AudioNativeEditContentResponseModel>(
      _request,
    );
  }

  /**
   * Finds an AudioNative project matching the provided URL, extracts content from the URL, updates the project content, and queues it for conversion and auto-publishing.
   * @param {ElevenLabs.BodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost} request
   * @param {AudioNativeClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AudioNativeEditContentResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.audioNative.updateContentFromUrl({
   *         url: "https://elevenlabs.io/blog/the_first_ai_that_can_laugh/"
   *     })
   */
  updateContentFromUrl(
    request: ElevenLabs.BodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost,
    requestOptions?: AudioNativeClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AudioNativeEditContentResponseModel> {
    return HttpResponsePromise.fromPromise(this.__updateContentFromUrl(request, requestOptions));
  }
  private async __updateContentFromUrl(
    request: ElevenLabs.BodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost,
    requestOptions?: AudioNativeClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AudioNativeEditContentResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.updateContentFromUrlConfig, requestOptions);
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
      .setPath('/v1/audio-native/content')
      .setRequestSchema(bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: audioNativeEditContentResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AudioNativeEditContentResponseModel>(
      _request,
    );
  }
}
