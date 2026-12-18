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
  BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPost,
  dictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRequest,
} from '../types/BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPost';
import {
  PronunciationDictionaryRulesResponseModel,
  pronunciationDictionaryRulesResponseModel,
} from '../../../../../types/PronunciationDictionaryRulesResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  PronunciationDictionary,
  pronunciationDictionaryRequest,
} from '../types/PronunciationDictionary';
import {
  RemovePronunciationDictionaryRulesRequest,
  removePronunciationDictionaryRulesRequestRequest,
} from '../types/RemovePronunciationDictionaryRulesRequest';

export declare namespace RulesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Rules operations.
 * Provides methods to interact with Rules-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class RulesClient extends BaseService {
  protected setConfig_1?: Partial<BaseClientOptions>;

  protected addConfig?: Partial<BaseClientOptions>;

  protected removeConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for set.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSetConfig(config: Partial<BaseClientOptions>): this {
    this.setConfig_1 = config;
    return this;
  }

  /**
   * Sets method-level configuration for add.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAddConfig(config: Partial<BaseClientOptions>): this {
    this.addConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for remove.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRemoveConfig(config: Partial<BaseClientOptions>): this {
    this.removeConfig = config;
    return this;
  }

  /**
   * Replaces all existing rules on the pronunciation dictionary with the provided ones.
   * @param {string} pronunciationDictionaryId - The id of the pronunciation dictionary
   * @param {ElevenLabs.pronunciationDictionaries.BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPost} request
   * @param {RulesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.PronunciationDictionaryRulesResponseModel>} - Successfully set rules on the pronunciation dictionary
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.pronunciationDictionaries.rules.set("21m00Tcm4TlvDq8ikWAM", {
   *         rules: [{
   *             stringToReplace: "stringToReplace",
   *             alias: "alias"
   *         }]
   *     })
   */
  set(
    pronunciationDictionaryId: string,
    request: ElevenLabs.pronunciationDictionaries.BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPost,
    requestOptions?: RulesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.PronunciationDictionaryRulesResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__set(pronunciationDictionaryId, request, requestOptions),
    );
  }
  private async __set(
    pronunciationDictionaryId: string,
    request: ElevenLabs.pronunciationDictionaries.BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPost,
    requestOptions?: RulesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.PronunciationDictionaryRulesResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.setConfig_1, requestOptions);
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
      .setPath('/v1/pronunciation-dictionaries/{pronunciation_dictionary_id}/set-rules')
      .setRequestSchema(
        dictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRequest,
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: pronunciationDictionaryRulesResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'pronunciation_dictionary_id',
        value: pronunciationDictionaryId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.PronunciationDictionaryRulesResponseModel>(
      _request,
    );
  }

  /**
   * Add rules to the pronunciation dictionary. If a rule with the same string_to_replace already exists, it will be replaced.
   * @param {string} pronunciationDictionaryId - The id of the pronunciation dictionary
   * @param {ElevenLabs.pronunciationDictionaries.PronunciationDictionary} request
   * @param {RulesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.PronunciationDictionaryRulesResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.pronunciationDictionaries.rules.add("21m00Tcm4TlvDq8ikWAM", {
   *         rules: [{
   *             stringToReplace: "stringToReplace",
   *             alias: "alias"
   *         }]
   *     })
   */
  add(
    pronunciationDictionaryId: string,
    request: ElevenLabs.pronunciationDictionaries.PronunciationDictionary,
    requestOptions?: RulesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.PronunciationDictionaryRulesResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__add(pronunciationDictionaryId, request, requestOptions),
    );
  }
  private async __add(
    pronunciationDictionaryId: string,
    request: ElevenLabs.pronunciationDictionaries.PronunciationDictionary,
    requestOptions?: RulesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.PronunciationDictionaryRulesResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.addConfig, requestOptions);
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
      .setPath('/v1/pronunciation-dictionaries/{pronunciation_dictionary_id}/add-rules')
      .setRequestSchema(pronunciationDictionaryRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: pronunciationDictionaryRulesResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'pronunciation_dictionary_id',
        value: pronunciationDictionaryId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.PronunciationDictionaryRulesResponseModel>(
      _request,
    );
  }

  /**
   * Remove rules from the pronunciation dictionary
   * @param {string} pronunciationDictionaryId - The id of the pronunciation dictionary
   * @param {ElevenLabs.pronunciationDictionaries.RemovePronunciationDictionaryRulesRequest} request
   * @param {RulesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.PronunciationDictionaryRulesResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.pronunciationDictionaries.rules.remove("21m00Tcm4TlvDq8ikWAM", {
   *         ruleStrings: ["ruleStrings"]
   *     })
   */
  remove(
    pronunciationDictionaryId: string,
    request: ElevenLabs.pronunciationDictionaries.RemovePronunciationDictionaryRulesRequest,
    requestOptions?: RulesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.PronunciationDictionaryRulesResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__remove(pronunciationDictionaryId, request, requestOptions),
    );
  }
  private async __remove(
    pronunciationDictionaryId: string,
    request: ElevenLabs.pronunciationDictionaries.RemovePronunciationDictionaryRulesRequest,
    requestOptions?: RulesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.PronunciationDictionaryRulesResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.removeConfig, requestOptions);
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
      .setPath('/v1/pronunciation-dictionaries/{pronunciation_dictionary_id}/remove-rules')
      .setRequestSchema(removePronunciationDictionaryRulesRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: pronunciationDictionaryRulesResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'pronunciation_dictionary_id',
        value: pronunciationDictionaryId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.PronunciationDictionaryRulesResponseModel>(
      _request,
    );
  }
}
