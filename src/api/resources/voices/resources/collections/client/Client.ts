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
  GetUserVoiceCollectionsResponseModel,
  getUserVoiceCollectionsResponseModel,
} from '../../../../../types/GetUserVoiceCollectionsResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  BodyCreateVoiceCollectionV1VoicesCollectionsPost,
  bodyCreateVoiceCollectionV1VoicesCollectionsPostRequest,
} from '../types/BodyCreateVoiceCollectionV1VoicesCollectionsPost';
import {
  UserVoiceCollectionResponseModel,
  userVoiceCollectionResponseModel,
} from '../../../../../types/UserVoiceCollectionResponseModel';
import {
  BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch,
  bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchRequest,
} from '../types/BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch';
import {
  DeleteUserVoiceCollectionResponseModel,
  deleteUserVoiceCollectionResponseModel,
} from '../../../../../types/DeleteUserVoiceCollectionResponseModel';
import {
  AddVoiceToUserVoiceCollectionResponseModel,
  addVoiceToUserVoiceCollectionResponseModel,
} from '../../../../../types/AddVoiceToUserVoiceCollectionResponseModel';
import {
  RemoveVoiceFromUserVoiceCollectionResponseModel,
  removeVoiceFromUserVoiceCollectionResponseModel,
} from '../../../../../types/RemoveVoiceFromUserVoiceCollectionResponseModel';

export declare namespace CollectionsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Collections operations.
 * Provides methods to interact with Collections-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class CollectionsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected addVoiceConfig?: Partial<BaseClientOptions>;

  protected removeVoiceConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for addVoice.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAddVoiceConfig(config: Partial<BaseClientOptions>): this {
    this.addVoiceConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for removeVoice.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRemoveVoiceConfig(config: Partial<BaseClientOptions>): this {
    this.removeVoiceConfig = config;
    return this;
  }

  /**
   * Returns all the voice collections the user has access to, sorted by title.
   * @param {CollectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetUserVoiceCollectionsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.collections.list()
   */
  list(
    requestOptions?: CollectionsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetUserVoiceCollectionsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(requestOptions));
  }
  private async __list(
    requestOptions?: CollectionsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetUserVoiceCollectionsResponseModel>> {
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
      .setPath('/v1/voices/collections')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getUserVoiceCollectionsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetUserVoiceCollectionsResponseModel>(
      _request,
    );
  }

  /**
   * Creates a new voice collection. The caller becomes its admin.
   * @param {ElevenLabs.voices.BodyCreateVoiceCollectionV1VoicesCollectionsPost} request
   * @param {CollectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.UserVoiceCollectionResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.collections.create({
   *         title: "title",
   *         icon: "icon"
   *     })
   */
  create(
    request: ElevenLabs.voices.BodyCreateVoiceCollectionV1VoicesCollectionsPost,
    requestOptions?: CollectionsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.UserVoiceCollectionResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.voices.BodyCreateVoiceCollectionV1VoicesCollectionsPost,
    requestOptions?: CollectionsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.UserVoiceCollectionResponseModel>> {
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
      .setPath('/v1/voices/collections')
      .setRequestSchema(bodyCreateVoiceCollectionV1VoicesCollectionsPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: userVoiceCollectionResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.UserVoiceCollectionResponseModel>(_request);
  }

  /**
   * Returns a voice collection the user has access to.
   * @param {string} collectionId - Collection ID.
   * @param {CollectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.UserVoiceCollectionResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.collections.get("collectionId")
   */
  get(
    collectionId: string,
    requestOptions?: CollectionsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.UserVoiceCollectionResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(collectionId, requestOptions));
  }
  private async __get(
    collectionId: string,
    requestOptions?: CollectionsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.UserVoiceCollectionResponseModel>> {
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
      .setPath('/v1/voices/collections/{collection_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: userVoiceCollectionResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'collection_id',
        value: collectionId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.UserVoiceCollectionResponseModel>(_request);
  }

  /**
   * Updates the title and icon of a voice collection. Fields that are omitted are left unchanged. Requires editor access to the collection.
   * @param {string} collectionId - Collection ID.
   * @param {ElevenLabs.voices.BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch} request
   * @param {CollectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.UserVoiceCollectionResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.collections.update("collectionId", {})
   */
  update(
    collectionId: string,
    request: ElevenLabs.voices.BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch = {},
    requestOptions?: CollectionsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.UserVoiceCollectionResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(collectionId, request, requestOptions));
  }
  private async __update(
    collectionId: string,
    request: ElevenLabs.voices.BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch = {},
    requestOptions?: CollectionsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.UserVoiceCollectionResponseModel>> {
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
        .setMethod('PATCH')
        .setPath('/v1/voices/collections/{collection_id}')
        .setRequestSchema(bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchRequest)
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: userVoiceCollectionResponseModel,
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([422])
        .addPathParam({
          key: 'collection_id',
          value: collectionId,
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.UserVoiceCollectionResponseModel>(_request);
  }

  /**
   * Deletes a voice collection. The voices in it are not deleted. Requires admin access to the collection.
   * @param {string} collectionId - Collection ID.
   * @param {CollectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DeleteUserVoiceCollectionResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.collections.delete("collectionId")
   */
  delete(
    collectionId: string,
    requestOptions?: CollectionsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DeleteUserVoiceCollectionResponseModel> {
    return HttpResponsePromise.fromPromise(this.__delete(collectionId, requestOptions));
  }
  private async __delete(
    collectionId: string,
    requestOptions?: CollectionsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DeleteUserVoiceCollectionResponseModel>> {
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
      .setPath('/v1/voices/collections/{collection_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: deleteUserVoiceCollectionResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'collection_id',
        value: collectionId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DeleteUserVoiceCollectionResponseModel>(
      _request,
    );
  }

  /**
   * Adds a voice to a voice collection. Adding a voice that is already in the collection succeeds without changes. Requires editor access to the collection.
   * @param {string} collectionId - Collection ID.
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {CollectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddVoiceToUserVoiceCollectionResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.collections.addVoice("collectionId", "21m00Tcm4TlvDq8ikWAM")
   */
  addVoice(
    collectionId: string,
    voiceId: string,
    requestOptions?: CollectionsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddVoiceToUserVoiceCollectionResponseModel> {
    return HttpResponsePromise.fromPromise(this.__addVoice(collectionId, voiceId, requestOptions));
  }
  private async __addVoice(
    collectionId: string,
    voiceId: string,
    requestOptions?: CollectionsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AddVoiceToUserVoiceCollectionResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.addVoiceConfig, requestOptions);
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
      .setPath('/v1/voices/collections/{collection_id}/voice/{voice_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: addVoiceToUserVoiceCollectionResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'collection_id',
        value: collectionId,
      })
      .addPathParam({
        key: 'voice_id',
        value: voiceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AddVoiceToUserVoiceCollectionResponseModel>(
      _request,
    );
  }

  /**
   * Removes a voice from a voice collection. The voice itself is not deleted. Requires editor access to the collection.
   * @param {string} collectionId - Collection ID.
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {CollectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.RemoveVoiceFromUserVoiceCollectionResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.collections.removeVoice("collectionId", "21m00Tcm4TlvDq8ikWAM")
   */
  removeVoice(
    collectionId: string,
    voiceId: string,
    requestOptions?: CollectionsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.RemoveVoiceFromUserVoiceCollectionResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__removeVoice(collectionId, voiceId, requestOptions),
    );
  }
  private async __removeVoice(
    collectionId: string,
    voiceId: string,
    requestOptions?: CollectionsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.RemoveVoiceFromUserVoiceCollectionResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.removeVoiceConfig, requestOptions);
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
      .setPath('/v1/voices/collections/{collection_id}/voice/{voice_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: removeVoiceFromUserVoiceCollectionResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'collection_id',
        value: collectionId,
      })
      .addPathParam({
        key: 'voice_id',
        value: voiceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.RemoveVoiceFromUserVoiceCollectionResponseModel>(
      _request,
    );
  }
}
