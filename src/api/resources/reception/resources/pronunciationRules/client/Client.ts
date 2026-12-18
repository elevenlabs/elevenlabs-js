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
  ReceptionPronunciationRulesResponse,
  receptionPronunciationRulesResponse,
} from '../../../../../types/ReceptionPronunciationRulesResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { GetPronunciationRulesRequest, ReceptionSetPronunciationRulesRequest } from './requests';
import { receptionSetPronunciationRulesRequestRequest } from '../types/ReceptionSetPronunciationRulesRequest';

export declare namespace PronunciationRulesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for PronunciationRules operations.
 * Provides methods to interact with PronunciationRules-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class PronunciationRulesClient extends BaseService {
  protected getConfig?: Partial<BaseClientOptions>;

  protected setConfig_1?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for set.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSetConfig(config: Partial<BaseClientOptions>): this {
    this.setConfig_1 = config;
    return this;
  }

  /**
   * Get how the receptionists say this business's words on calls.
   * @param {ElevenLabs.reception.GetPronunciationRulesRequest} request
   * @param {PronunciationRulesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionPronunciationRulesResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.pronunciationRules.get({
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  get(
    request: ElevenLabs.reception.GetPronunciationRulesRequest,
    requestOptions?: PronunciationRulesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionPronunciationRulesResponse> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: ElevenLabs.reception.GetPronunciationRulesRequest,
    requestOptions?: PronunciationRulesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionPronunciationRulesResponse>> {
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
      .setPath('/v1/reception/pronunciation-rules')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionPronunciationRulesResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionPronunciationRulesResponse>(
      _request,
    );
  }

  /**
   * Replace how the receptionists say this business's words on calls. Send the full list; an empty list clears the rules.
   * @param {ElevenLabs.reception.ReceptionSetPronunciationRulesRequest} request
   * @param {PronunciationRulesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionPronunciationRulesResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.pronunciationRules.set({
   *         xiWorkspaceId: "xiWorkspaceId",
   *         rules: [{
   *             word: "word",
   *             pronunciation: "pronunciation"
   *         }]
   *     })
   */
  set(
    request: ElevenLabs.reception.ReceptionSetPronunciationRulesRequest,
    requestOptions?: PronunciationRulesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionPronunciationRulesResponse> {
    return HttpResponsePromise.fromPromise(this.__set(request, requestOptions));
  }
  private async __set(
    request: ElevenLabs.reception.ReceptionSetPronunciationRulesRequest,
    requestOptions?: PronunciationRulesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionPronunciationRulesResponse>> {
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
      .setMethod('PUT')
      .setPath('/v1/reception/pronunciation-rules')
      .setRequestSchema(receptionSetPronunciationRulesRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionPronunciationRulesResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ rules: request.rules })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionPronunciationRulesResponse>(
      _request,
    );
  }
}
