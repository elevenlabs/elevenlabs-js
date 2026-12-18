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
  GetVoiceAccentsResponseModel,
  getVoiceAccentsResponseModel,
} from '../../../../../types/GetVoiceAccentsResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { GetAccentsRequest } from './requests';

export declare namespace AccentsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Accents operations.
 * Provides methods to interact with Accents-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AccentsClient extends BaseService {
  protected getConfig?: Partial<BaseClientOptions>;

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
   * Gets the list of available accents in the shared voice library.
   * @param {ElevenLabs.voices.GetAccentsRequest} request
   * @param {AccentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetVoiceAccentsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.accents.get()
   */
  get(
    request: ElevenLabs.voices.GetAccentsRequest = {},
    requestOptions?: AccentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetVoiceAccentsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: ElevenLabs.voices.GetAccentsRequest = {},
    requestOptions?: AccentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetVoiceAccentsResponseModel>> {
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
      .setPath('/v1/voices/accents')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getVoiceAccentsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'language',
        value: request.language,
      })
      .addQueryParam({
        key: 'model_id',
        value: request.modelId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetVoiceAccentsResponseModel>(_request);
  }
}
