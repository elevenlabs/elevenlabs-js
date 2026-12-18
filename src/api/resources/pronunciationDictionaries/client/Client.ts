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
  BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost,
  bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostRequest,
} from '../types/BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost';
import {
  AddPronunciationDictionaryResponseModel,
  addPronunciationDictionaryResponseModel,
} from '../../../types/AddPronunciationDictionaryResponseModel';
import { HttpValidationError } from '../../../types/HttpValidationError';
import {
  BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost,
  bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRequest,
} from '../types/BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost';
import {
  GetPronunciationDictionaryWithRulesResponseModel,
  getPronunciationDictionaryWithRulesResponseModel,
} from '../../../types/GetPronunciationDictionaryWithRulesResponseModel';
import {
  BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch,
  pronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchRequest,
} from '../types/BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch';
import {
  GetPronunciationDictionaryMetadataResponse,
  getPronunciationDictionaryMetadataResponse,
} from '../../../types/GetPronunciationDictionaryMetadataResponse';
import {
  GetPronunciationDictionariesMetadataResponseModel,
  getPronunciationDictionariesMetadataResponseModel,
} from '../../../types/GetPronunciationDictionariesMetadataResponseModel';
import { ListPronunciationDictionariesRequest } from './requests';
import { RulesClient } from '../resources/rules/client/Client';

export declare namespace PronunciationDictionariesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for PronunciationDictionaries operations.
 * Provides methods to interact with PronunciationDictionaries-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class PronunciationDictionariesClient extends BaseService {
  protected _rules: RulesClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get rules(): RulesClient {
    return (this._rules ??= new RulesClient(this._options));
  }

  protected createFromFileConfig?: Partial<BaseClientOptions>;

  protected createFromRulesConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected downloadConfig?: Partial<BaseClientOptions>;

  protected listConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for createFromFile.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateFromFileConfig(config: Partial<BaseClientOptions>): this {
    this.createFromFileConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for createFromRules.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateFromRulesConfig(config: Partial<BaseClientOptions>): this {
    this.createFromRulesConfig = config;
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
   * Sets method-level configuration for download.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDownloadConfig(config: Partial<BaseClientOptions>): this {
    this.downloadConfig = config;
    return this;
  }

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
   * Creates a new pronunciation dictionary from a lexicon .PLS file
   * @param {ElevenLabs.BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost} request
   * @param {PronunciationDictionariesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddPronunciationDictionaryResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.pronunciationDictionaries.createFromFile({
   *         name: "My Dictionary"
   *     })
   */
  createFromFile(
    request: ElevenLabs.BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost,
    requestOptions?: PronunciationDictionariesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddPronunciationDictionaryResponseModel> {
    return HttpResponsePromise.fromPromise(this.__createFromFile(request, requestOptions));
  }
  private async __createFromFile(
    request: ElevenLabs.BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost,
    requestOptions?: PronunciationDictionariesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AddPronunciationDictionaryResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.createFromFileConfig, requestOptions);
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
      .setPath('/v1/pronunciation-dictionaries/add-from-file')
      .setRequestSchema(
        bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostRequest,
      )
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: addPronunciationDictionaryResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AddPronunciationDictionaryResponseModel>(
      _request,
    );
  }

  /**
   * Creates a new pronunciation dictionary from provided rules.
   * @param {ElevenLabs.BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost} request
   * @param {PronunciationDictionariesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddPronunciationDictionaryResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.pronunciationDictionaries.createFromRules({
   *         rules: [{
   *             stringToReplace: "stringToReplace",
   *             alias: "alias"
   *         }],
   *         name: "My Dictionary"
   *     })
   */
  createFromRules(
    request: ElevenLabs.BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost,
    requestOptions?: PronunciationDictionariesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddPronunciationDictionaryResponseModel> {
    return HttpResponsePromise.fromPromise(this.__createFromRules(request, requestOptions));
  }
  private async __createFromRules(
    request: ElevenLabs.BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost,
    requestOptions?: PronunciationDictionariesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AddPronunciationDictionaryResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.createFromRulesConfig, requestOptions);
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
      .setPath('/v1/pronunciation-dictionaries/add-from-rules')
      .setRequestSchema(
        bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRequest,
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: addPronunciationDictionaryResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AddPronunciationDictionaryResponseModel>(
      _request,
    );
  }

  /**
   * Get metadata for a pronunciation dictionary
   * @param {string} pronunciationDictionaryId - The id of the pronunciation dictionary
   * @param {PronunciationDictionariesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetPronunciationDictionaryWithRulesResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.pronunciationDictionaries.get("21m00Tcm4TlvDq8ikWAM")
   */
  get(
    pronunciationDictionaryId: string,
    requestOptions?: PronunciationDictionariesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetPronunciationDictionaryWithRulesResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(pronunciationDictionaryId, requestOptions));
  }
  private async __get(
    pronunciationDictionaryId: string,
    requestOptions?: PronunciationDictionariesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetPronunciationDictionaryWithRulesResponseModel>> {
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
      .setPath('/v1/pronunciation-dictionaries/{pronunciation_dictionary_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getPronunciationDictionaryWithRulesResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'pronunciation_dictionary_id',
        value: pronunciationDictionaryId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetPronunciationDictionaryWithRulesResponseModel>(
      _request,
    );
  }

  /**
   * Partially update the pronunciation dictionary without changing the version
   * @param {string} pronunciationDictionaryId - The id of the pronunciation dictionary
   * @param {ElevenLabs.BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch} request
   * @param {PronunciationDictionariesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetPronunciationDictionaryMetadataResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.pronunciationDictionaries.update("21m00Tcm4TlvDq8ikWAM", {})
   */
  update(
    pronunciationDictionaryId: string,
    request: ElevenLabs.BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch = {},
    requestOptions?: PronunciationDictionariesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetPronunciationDictionaryMetadataResponse> {
    return HttpResponsePromise.fromPromise(
      this.__update(pronunciationDictionaryId, request, requestOptions),
    );
  }
  private async __update(
    pronunciationDictionaryId: string,
    request: ElevenLabs.BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch = {},
    requestOptions?: PronunciationDictionariesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetPronunciationDictionaryMetadataResponse>> {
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
        .setPath('/v1/pronunciation-dictionaries/{pronunciation_dictionary_id}')
        .setRequestSchema(
          pronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchRequest,
        )
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: getPronunciationDictionaryMetadataResponse,
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([422])
        .addPathParam({
          key: 'pronunciation_dictionary_id',
          value: pronunciationDictionaryId,
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.GetPronunciationDictionaryMetadataResponse>(
      _request,
    );
  }

  /**
   * Get a PLS file with a pronunciation dictionary version rules
   * @param {string} dictionaryId - The id of the pronunciation dictionary
   * @param {string} versionId - The id of the pronunciation dictionary version
   * @param {PronunciationDictionariesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - The PLS file containing pronunciation dictionary rules
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.pronunciationDictionaries.download("21m00Tcm4TlvDq8ikWAM", "BdF0s0aZ3oFoKnDYdTox")
   */
  download(
    dictionaryId: string,
    versionId: string,
    requestOptions?: PronunciationDictionariesClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(
      this.__download(dictionaryId, versionId, requestOptions),
    );
  }
  private async __download(
    dictionaryId: string,
    versionId: string,
    requestOptions?: PronunciationDictionariesClient.RequestOptions,
  ): Promise<WithRawResponse<ReadableStream<Uint8Array>>> {
    const resolvedConfig = this.getResolvedConfig(this.downloadConfig, requestOptions);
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
      .setPath('/v1/pronunciation-dictionaries/{dictionary_id}/{version_id}/download')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Binary,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'dictionary_id',
        value: dictionaryId,
      })
      .addPathParam({
        key: 'version_id',
        value: versionId,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }

  /**
   * Get a list of the pronunciation dictionaries you have access to and their metadata
   * @param {ElevenLabs.ListPronunciationDictionariesRequest} request
   * @param {PronunciationDictionariesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetPronunciationDictionariesMetadataResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.pronunciationDictionaries.list()
   */
  list(
    request: ElevenLabs.ListPronunciationDictionariesRequest = {},
    requestOptions?: PronunciationDictionariesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetPronunciationDictionariesMetadataResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.ListPronunciationDictionariesRequest = {},
    requestOptions?: PronunciationDictionariesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetPronunciationDictionariesMetadataResponseModel>> {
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
      .setPath('/v1/pronunciation-dictionaries')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getPronunciationDictionariesMetadataResponseModel,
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
        key: 'sort',
        value: request.sort,
      })
      .addQueryParam({
        key: 'sort_direction',
        value: request.sortDirection,
      })
      .addQueryParam({
        key: 'include_archived',
        value: request.includeArchived,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetPronunciationDictionariesMetadataResponseModel>(
      _request,
    );
  }
}
