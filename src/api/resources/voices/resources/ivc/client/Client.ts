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
  BodyAddVoiceV1VoicesAddPost,
  bodyAddVoiceV1VoicesAddPostRequest,
} from '../types/BodyAddVoiceV1VoicesAddPost';
import {
  AddVoiceIvcResponseModel,
  addVoiceIvcResponseModel,
} from '../../../../../types/AddVoiceIvcResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';

export declare namespace IvcClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Ivc operations.
 * Provides methods to interact with Ivc-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class IvcClient extends BaseService {
  protected createConfig?: Partial<BaseClientOptions>;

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
   * Create a voice clone and add it to your Voices
   * @param {ElevenLabs.voices.BodyAddVoiceV1VoicesAddPost} request
   * @param {IvcClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddVoiceIvcResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.ivc.create({
   *         name: "John Smith",
   *         files: [fs.createReadStream("/path/to/your/file")]
   *     })
   */
  create(
    request: ElevenLabs.voices.BodyAddVoiceV1VoicesAddPost,
    requestOptions?: IvcClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddVoiceIvcResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.voices.BodyAddVoiceV1VoicesAddPost,
    requestOptions?: IvcClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AddVoiceIvcResponseModel>> {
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
      .setPath('/v1/voices/add')
      .setRequestSchema(bodyAddVoiceV1VoicesAddPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: addVoiceIvcResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AddVoiceIvcResponseModel>(_request);
  }
}
