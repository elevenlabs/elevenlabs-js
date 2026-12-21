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
import { Voice, voice } from '../../../types/Voice';
import { HttpValidationError } from '../../../types/HttpValidationError';
import {
  BodyGetSimilarLibraryVoicesV1SimilarVoicesPost,
  GetSharedVoicesRequest,
  GetVoicesRequest,
  SearchVoicesRequest,
} from './requests';
import {
  DeleteVoiceResponseModel,
  deleteVoiceResponseModel,
} from '../../../types/DeleteVoiceResponseModel';
import {
  BodyEditVoiceV1VoicesVoiceIdEditPost,
  bodyEditVoiceV1VoicesVoiceIdEditPostRequest,
} from '../types/BodyEditVoiceV1VoicesVoiceIdEditPost';
import {
  EditVoiceResponseModel,
  editVoiceResponseModel,
} from '../../../types/EditVoiceResponseModel';
import { GetVoicesV2Response, getVoicesV2Response } from '../../../types/GetVoicesV2Response';
import {
  ReplicateVoiceToIsolatedEnvironmentRequestModel,
  replicateVoiceToIsolatedEnvironmentRequestModelRequest,
} from '../types/ReplicateVoiceToIsolatedEnvironmentRequestModel';
import {
  ReplicateVoiceToIsolatedEnvironmentResponseModel,
  replicateVoiceToIsolatedEnvironmentResponseModel,
} from '../../../types/ReplicateVoiceToIsolatedEnvironmentResponseModel';
import {
  BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost,
  bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostRequest,
} from '../types/BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost';
import { AddVoiceResponseModel, addVoiceResponseModel } from '../../../types/AddVoiceResponseModel';
import { bodyGetSimilarLibraryVoicesV1SimilarVoicesPostRequest } from '../types/BodyGetSimilarLibraryVoicesV1SimilarVoicesPost';
import {
  GetLibraryVoicesResponse,
  getLibraryVoicesResponse,
} from '../../../types/GetLibraryVoicesResponse';
import { PvcClient } from '../resources/pvc/client/Client';
import { SamplesClient } from '../resources/samples/client/Client';
import { CollectionsClient } from '../resources/collections/client/Client';
import { SettingsClient } from '../resources/settings/client/Client';
import { AccentsClient } from '../resources/accents/client/Client';
import { IvcClient } from '../resources/ivc/client/Client';

export declare namespace VoicesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Voices operations.
 * Provides methods to interact with Voices-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class VoicesClient extends BaseService {
  protected _pvc: PvcClient | undefined;
  protected _samples: SamplesClient | undefined;
  protected _collections: CollectionsClient | undefined;
  protected _settings: SettingsClient | undefined;
  protected _accents: AccentsClient | undefined;
  protected _ivc: IvcClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get pvc(): PvcClient {
    return (this._pvc ??= new PvcClient(this._options));
  }

  public get samples(): SamplesClient {
    return (this._samples ??= new SamplesClient(this._options));
  }

  public get collections(): CollectionsClient {
    return (this._collections ??= new CollectionsClient(this._options));
  }

  public get settings(): SettingsClient {
    return (this._settings ??= new SettingsClient(this._options));
  }

  public get accents(): AccentsClient {
    return (this._accents ??= new AccentsClient(this._options));
  }

  public get ivc(): IvcClient {
    return (this._ivc ??= new IvcClient(this._options));
  }

  protected getConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected searchConfig?: Partial<BaseClientOptions>;

  protected replicateToIsolatedEnvironmentConfig?: Partial<BaseClientOptions>;

  protected shareConfig?: Partial<BaseClientOptions>;

  protected findSimilarVoicesConfig?: Partial<BaseClientOptions>;

  protected getSharedConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for update.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.updateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for search.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSearchConfig(config: Partial<BaseClientOptions>): this {
    this.searchConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for replicateToIsolatedEnvironment.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setReplicateToIsolatedEnvironmentConfig(config: Partial<BaseClientOptions>): this {
    this.replicateToIsolatedEnvironmentConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for share.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setShareConfig(config: Partial<BaseClientOptions>): this {
    this.shareConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for findSimilarVoices.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setFindSimilarVoicesConfig(config: Partial<BaseClientOptions>): this {
    this.findSimilarVoicesConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getShared.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetSharedConfig(config: Partial<BaseClientOptions>): this {
    this.getSharedConfig = config;
    return this;
  }

  /**
   * Returns metadata about a specific voice.
   * @param {string} voiceId - ID of the voice to be used. You can use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.
   * @param {ElevenLabs.GetVoicesRequest} request
   * @param {VoicesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.Voice>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.get("21m00Tcm4TlvDq8ikWAM")
   */
  get(
    voiceId: string,
    request: ElevenLabs.GetVoicesRequest = {},
    requestOptions?: VoicesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.Voice> {
    return HttpResponsePromise.fromPromise(this.__get(voiceId, request, requestOptions));
  }
  private async __get(
    voiceId: string,
    request: ElevenLabs.GetVoicesRequest = {},
    requestOptions?: VoicesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.Voice>> {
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
      .setPath('/v1/voices/{voice_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: voice,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'voice_id',
        value: voiceId,
      })
      .addQueryParam({
        key: 'with_settings',
        value: request.withSettings,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.Voice>(_request);
  }

  /**
   * Deletes a voice by its ID.
   * @param {string} voiceId - ID of the voice to be used. You can use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.
   * @param {VoicesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DeleteVoiceResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.delete("21m00Tcm4TlvDq8ikWAM")
   */
  delete(
    voiceId: string,
    requestOptions?: VoicesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DeleteVoiceResponseModel> {
    return HttpResponsePromise.fromPromise(this.__delete(voiceId, requestOptions));
  }
  private async __delete(
    voiceId: string,
    requestOptions?: VoicesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DeleteVoiceResponseModel>> {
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
      .setPath('/v1/voices/{voice_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: deleteVoiceResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'voice_id',
        value: voiceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DeleteVoiceResponseModel>(_request);
  }

  /**
   * Edit a voice created by you.
   * @param {string} voiceId - ID of the voice to be used. You can use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.
   * @param {ElevenLabs.BodyEditVoiceV1VoicesVoiceIdEditPost} request
   * @param {VoicesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.EditVoiceResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.update("21m00Tcm4TlvDq8ikWAM", {
   *         name: "John Smith"
   *     })
   */
  update(
    voiceId: string,
    request: ElevenLabs.BodyEditVoiceV1VoicesVoiceIdEditPost,
    requestOptions?: VoicesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.EditVoiceResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(voiceId, request, requestOptions));
  }
  private async __update(
    voiceId: string,
    request: ElevenLabs.BodyEditVoiceV1VoicesVoiceIdEditPost,
    requestOptions?: VoicesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.EditVoiceResponseModel>> {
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
      .setPath('/v1/voices/{voice_id}/edit')
      .setRequestSchema(bodyEditVoiceV1VoicesVoiceIdEditPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: editVoiceResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'voice_id',
        value: voiceId,
      })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.EditVoiceResponseModel>(_request);
  }

  /**
   * Gets a list of all available voices for a user with search, filtering and pagination.
   * @param {ElevenLabs.SearchVoicesRequest} request
   * @param {VoicesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetVoicesV2Response>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.search()
   */
  search(
    request: ElevenLabs.SearchVoicesRequest = {},
    requestOptions?: VoicesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetVoicesV2Response> {
    return HttpResponsePromise.fromPromise(this.__search(request, requestOptions));
  }
  private async __search(
    request: ElevenLabs.SearchVoicesRequest = {},
    requestOptions?: VoicesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetVoicesV2Response>> {
    const resolvedConfig = this.getResolvedConfig(this.searchConfig, requestOptions);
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
      .setPath('/v2/voices')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getVoicesV2Response,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'next_page_token',
        value: request.nextPageToken,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'sort',
        value: request.sort,
      })
      .addQueryParam({
        key: 'sort_direction',
        value: request.sortDirection,
      })
      .addQueryParam({
        key: 'voice_type',
        value: request.voiceType,
      })
      .addQueryParam({
        key: 'category',
        value: request.category,
      })
      .addQueryParam({
        key: 'fine_tuning_state',
        value: request.fineTuningState,
      })
      .addQueryParam({
        key: 'collection_id',
        value: request.collectionId,
      })
      .addQueryParam({
        key: 'gender',
        value: request.gender,
      })
      .addQueryParam({
        key: 'age',
        value: request.age,
      })
      .addQueryParam({
        key: 'language',
        value: request.language,
      })
      .addQueryParam({
        key: 'accent',
        value: request.accent,
      })
      .addQueryParam({
        key: 'use_cases',
        value: request.useCases,
      })
      .addQueryParam({
        key: 'min_notice_period_days',
        value: request.minNoticePeriodDays,
      })
      .addQueryParam({
        key: 'include_custom_rates',
        value: request.includeCustomRates,
      })
      .addQueryParam({
        key: 'include_live_moderated',
        value: request.includeLiveModerated,
      })
      .addQueryParam({
        key: 'high_quality',
        value: request.highQuality,
      })
      .addQueryParam({
        key: 'include_total_count',
        value: request.includeTotalCount,
      })
      .addQueryParam({
        key: 'voice_ids',
        value: request.voiceIds,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetVoicesV2Response>(_request);
  }

  /**
   * Replicates an Instant Voice Clone or Voice Design voice to a workspace in a different data residency. The target workspace must belong to the same consolidated billing group. The user must have VOICES_WRITE in the source workspace, and be an admin on the source voice. Human users (i.e. not service accounts) must also have VOICES_WRITE in the target workspace. This endpoint is available on the central environment only.
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {ElevenLabs.ReplicateVoiceToIsolatedEnvironmentRequestModel} request
   * @param {VoicesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReplicateVoiceToIsolatedEnvironmentResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.replicateToIsolatedEnvironment("21m00Tcm4TlvDq8ikWAM", {
   *         targetWorkspaceId: "targetWorkspaceId"
   *     })
   */
  replicateToIsolatedEnvironment(
    voiceId: string,
    request: ElevenLabs.ReplicateVoiceToIsolatedEnvironmentRequestModel,
    requestOptions?: VoicesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReplicateVoiceToIsolatedEnvironmentResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__replicateToIsolatedEnvironment(voiceId, request, requestOptions),
    );
  }
  private async __replicateToIsolatedEnvironment(
    voiceId: string,
    request: ElevenLabs.ReplicateVoiceToIsolatedEnvironmentRequestModel,
    requestOptions?: VoicesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReplicateVoiceToIsolatedEnvironmentResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(
      this.replicateToIsolatedEnvironmentConfig,
      requestOptions,
    );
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
      .setPath('/v1/voices/{voice_id}/replicate-to-isolated-environment')
      .setRequestSchema(replicateVoiceToIsolatedEnvironmentRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: replicateVoiceToIsolatedEnvironmentResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'voice_id',
        value: voiceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReplicateVoiceToIsolatedEnvironmentResponseModel>(
      _request,
    );
  }

  /**
   * Add a shared voice to your collection of Voices
   * @param {string} publicUserId - Public user ID used to publicly identify ElevenLabs users.
   * @param {string} voiceId - ID of the voice to be used. You can use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.
   * @param {ElevenLabs.BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost} request
   * @param {VoicesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddVoiceResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.share("63e06b7e7cafdc46be4d2e0b3f045940231ae058d508589653d74d1265a574ca", "21m00Tcm4TlvDq8ikWAM", {
   *         newName: "John Smith"
   *     })
   */
  share(
    publicUserId: string,
    voiceId: string,
    request: ElevenLabs.BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost,
    requestOptions?: VoicesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddVoiceResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__share(publicUserId, voiceId, request, requestOptions),
    );
  }
  private async __share(
    publicUserId: string,
    voiceId: string,
    request: ElevenLabs.BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost,
    requestOptions?: VoicesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AddVoiceResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.shareConfig, requestOptions);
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
      .setPath('/v1/voices/add/{public_user_id}/{voice_id}')
      .setRequestSchema(bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: addVoiceResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'public_user_id',
        value: publicUserId,
      })
      .addPathParam({
        key: 'voice_id',
        value: voiceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AddVoiceResponseModel>(_request);
  }

  /**
   * Returns a list of shared voices similar to the provided audio sample. If neither similarity_threshold nor top_k is provided, we will apply default values.
   * @param {ElevenLabs.BodyGetSimilarLibraryVoicesV1SimilarVoicesPost} request
   * @param {VoicesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetLibraryVoicesResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.findSimilarVoices()
   */
  findSimilarVoices(
    request: ElevenLabs.BodyGetSimilarLibraryVoicesV1SimilarVoicesPost = {},
    requestOptions?: VoicesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetLibraryVoicesResponse> {
    return HttpResponsePromise.fromPromise(this.__findSimilarVoices(request, requestOptions));
  }
  private async __findSimilarVoices(
    request: ElevenLabs.BodyGetSimilarLibraryVoicesV1SimilarVoicesPost = {},
    requestOptions?: VoicesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetLibraryVoicesResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.findSimilarVoicesConfig, requestOptions);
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
      .setPath('/v1/similar-voices')
      .setRequestSchema(bodyGetSimilarLibraryVoicesV1SimilarVoicesPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: getLibraryVoicesResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'category',
        value: request.category,
      })
      .addQueryParam({
        key: 'gender',
        value: request.gender,
      })
      .addQueryParam({
        key: 'age',
        value: request.age,
      })
      .addQueryParam({
        key: 'use_cases',
        value: request.useCases,
      })
      .addQueryParam({
        key: 'min_notice_period_days',
        value: request.minNoticePeriodDays,
      })
      .addQueryParam({
        key: 'include_custom_rates',
        value: request.includeCustomRates,
      })
      .addQueryParam({
        key: 'include_live_moderated',
        value: request.includeLiveModerated,
      })
      .addQueryParam({
        key: 'owner_id',
        value: request.ownerId,
      })
      .addBody({
        audioFile: request.audioFile,
        similarityThreshold: request.similarityThreshold,
        topK: request.topK,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetLibraryVoicesResponse>(_request);
  }

  /**
   * Retrieves a list of shared voices.
   * @param {ElevenLabs.GetSharedVoicesRequest} request
   * @param {VoicesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetLibraryVoicesResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.getShared()
   */
  getShared(
    request: ElevenLabs.GetSharedVoicesRequest = {},
    requestOptions?: VoicesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetLibraryVoicesResponse> {
    return HttpResponsePromise.fromPromise(this.__getShared(request, requestOptions));
  }
  private async __getShared(
    request: ElevenLabs.GetSharedVoicesRequest = {},
    requestOptions?: VoicesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetLibraryVoicesResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getSharedConfig, requestOptions);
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
      .setPath('/v1/shared-voices')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getLibraryVoicesResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'category',
        value: request.category,
      })
      .addQueryParam({
        key: 'gender',
        value: request.gender,
      })
      .addQueryParam({
        key: 'age',
        value: request.age,
      })
      .addQueryParam({
        key: 'accent',
        value: request.accent,
      })
      .addQueryParam({
        key: 'language',
        value: request.language,
      })
      .addQueryParam({
        key: 'locale',
        value: request.locale,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'use_cases',
        value: request.useCases,
      })
      .addQueryParam({
        key: 'descriptives',
        value: request.descriptives,
      })
      .addQueryParam({
        key: 'featured',
        value: request.featured,
      })
      .addQueryParam({
        key: 'min_notice_period_days',
        value: request.minNoticePeriodDays,
      })
      .addQueryParam({
        key: 'include_custom_rates',
        value: request.includeCustomRates,
      })
      .addQueryParam({
        key: 'include_live_moderated',
        value: request.includeLiveModerated,
      })
      .addQueryParam({
        key: 'reader_app_enabled',
        value: request.readerAppEnabled,
      })
      .addQueryParam({
        key: 'owner_id',
        value: request.ownerId,
      })
      .addQueryParam({
        key: 'sort',
        value: request.sort,
      })
      .addQueryParam({
        key: 'page',
        value: request.page,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetLibraryVoicesResponse>(_request);
  }
}
