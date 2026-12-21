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
  MusicFinetunePageResponseModel,
  musicFinetunePageResponseModel,
} from '../../../../../types/MusicFinetunePageResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListFinetunesRequest } from './requests';
import {
  BodyCreateMusicFinetuneV1MusicFinetunesPost,
  bodyCreateMusicFinetuneV1MusicFinetunesPostRequest,
} from '../types/BodyCreateMusicFinetuneV1MusicFinetunesPost';
import {
  MusicFinetuneResponseModel,
  musicFinetuneResponseModel,
} from '../../../../../types/MusicFinetuneResponseModel';
import {
  UpdateMusicFinetuneRequestModel,
  updateMusicFinetuneRequestModelRequest,
} from '../types/UpdateMusicFinetuneRequestModel';

export declare namespace FinetunesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Finetunes operations.
 * Provides methods to interact with Finetunes-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class FinetunesClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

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
   * List music finetunes accessible to you (your own, workspace-shared, and ElevenLabs-curated), with optional filtering, sorting, and cursor pagination.
   * @param {ElevenLabs.music.ListFinetunesRequest} request
   * @param {FinetunesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.MusicFinetunePageResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.music.finetunes.list()
   */
  list(
    request: ElevenLabs.music.ListFinetunesRequest = {},
    requestOptions?: FinetunesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.MusicFinetunePageResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.music.ListFinetunesRequest = {},
    requestOptions?: FinetunesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.MusicFinetunePageResponseModel>> {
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
      .setPath('/v1/music/finetunes')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: musicFinetunePageResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'visibility',
        value: request.visibility,
      })
      .addQueryParam({
        key: 'created_by',
        value: request.createdBy,
      })
      .addQueryParam({
        key: 'sort',
        value: request.sort,
      })
      .addQueryParam({
        key: 'sort_direction',
        value: request.sortDirection,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.MusicFinetunePageResponseModel>(_request);
  }

  /**
   * Create a new music finetune
   * @param {ElevenLabs.music.BodyCreateMusicFinetuneV1MusicFinetunesPost} request
   * @param {FinetunesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.MusicFinetuneResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.ForbiddenError}
   * @throws {@link ElevenLabs.NotFoundError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.music.finetunes.create({
   *         name: "name",
   *         primaryGenre: "primaryGenre"
   *     })
   */
  create(
    request: ElevenLabs.music.BodyCreateMusicFinetuneV1MusicFinetunesPost,
    requestOptions?: FinetunesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.MusicFinetuneResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.music.BodyCreateMusicFinetuneV1MusicFinetunesPost,
    requestOptions?: FinetunesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.MusicFinetuneResponseModel>> {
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
      .setPath('/v1/music/finetunes')
      .setRequestSchema(bodyCreateMusicFinetuneV1MusicFinetunesPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: musicFinetuneResponseModel,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([403, 404, 422])
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.MusicFinetuneResponseModel>(_request);
  }

  /**
   * Get a music finetune.
   * @param {string} finetuneId -
   * @param {FinetunesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.MusicFinetuneResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.ForbiddenError}
   * @throws {@link ElevenLabs.NotFoundError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.music.finetunes.get("finetuneId")
   */
  get(
    finetuneId: string,
    requestOptions?: FinetunesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.MusicFinetuneResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(finetuneId, requestOptions));
  }
  private async __get(
    finetuneId: string,
    requestOptions?: FinetunesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.MusicFinetuneResponseModel>> {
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
      .setPath('/v1/music/finetunes/{finetune_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: musicFinetuneResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([403, 404, 422])
      .addPathParam({
        key: 'finetune_id',
        value: finetuneId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.MusicFinetuneResponseModel>(_request);
  }

  /**
   * Update a music finetune.
   * @param {string} finetuneId -
   * @param {ElevenLabs.music.UpdateMusicFinetuneRequestModel} request
   * @param {FinetunesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.MusicFinetuneResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.ForbiddenError}
   * @throws {@link ElevenLabs.NotFoundError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.music.finetunes.update("finetuneId", {})
   */
  update(
    finetuneId: string,
    request: ElevenLabs.music.UpdateMusicFinetuneRequestModel = {},
    requestOptions?: FinetunesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.MusicFinetuneResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(finetuneId, request, requestOptions));
  }
  private async __update(
    finetuneId: string,
    request: ElevenLabs.music.UpdateMusicFinetuneRequestModel = {},
    requestOptions?: FinetunesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.MusicFinetuneResponseModel>> {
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
      .setMethod('PATCH')
      .setPath('/v1/music/finetunes/{finetune_id}')
      .setRequestSchema(updateMusicFinetuneRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: musicFinetuneResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([403, 404, 422])
      .addPathParam({
        key: 'finetune_id',
        value: finetuneId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.MusicFinetuneResponseModel>(_request);
  }

  /**
   * Delete a music finetune
   * @param {string} finetuneId -
   * @param {FinetunesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.MusicFinetuneResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.ForbiddenError}
   * @throws {@link ElevenLabs.NotFoundError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.music.finetunes.delete("finetuneId")
   */
  delete(
    finetuneId: string,
    requestOptions?: FinetunesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.MusicFinetuneResponseModel> {
    return HttpResponsePromise.fromPromise(this.__delete(finetuneId, requestOptions));
  }
  private async __delete(
    finetuneId: string,
    requestOptions?: FinetunesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.MusicFinetuneResponseModel>> {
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
      .setPath('/v1/music/finetunes/{finetune_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: musicFinetuneResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([403, 404, 422])
      .addPathParam({
        key: 'finetune_id',
        value: finetuneId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.MusicFinetuneResponseModel>(_request);
  }
}
