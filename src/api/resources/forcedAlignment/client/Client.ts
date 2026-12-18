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
  BodyCreateForcedAlignmentV1ForcedAlignmentPost,
  bodyCreateForcedAlignmentV1ForcedAlignmentPostRequest,
} from '../types/BodyCreateForcedAlignmentV1ForcedAlignmentPost';
import {
  ForcedAlignmentResponseModel,
  forcedAlignmentResponseModel,
} from '../../../types/ForcedAlignmentResponseModel';
import { HttpValidationError } from '../../../types/HttpValidationError';

export declare namespace ForcedAlignmentClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for ForcedAlignment operations.
 * Provides methods to interact with ForcedAlignment-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ForcedAlignmentClient extends BaseService {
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
   * Force align an audio file to text. Use this endpoint to get the timing information for each character and word in an audio file based on a provided text transcript.
   * @param {ElevenLabs.BodyCreateForcedAlignmentV1ForcedAlignmentPost} request
   * @param {ForcedAlignmentClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ForcedAlignmentResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.forcedAlignment.create({
   *         file: fs.createReadStream("/path/to/your/file"),
   *         text: "text"
   *     })
   */
  create(
    request: ElevenLabs.BodyCreateForcedAlignmentV1ForcedAlignmentPost,
    requestOptions?: ForcedAlignmentClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ForcedAlignmentResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.BodyCreateForcedAlignmentV1ForcedAlignmentPost,
    requestOptions?: ForcedAlignmentClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ForcedAlignmentResponseModel>> {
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
      .setPath('/v1/forced-alignment')
      .setRequestSchema(bodyCreateForcedAlignmentV1ForcedAlignmentPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: forcedAlignmentResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ForcedAlignmentResponseModel>(_request);
  }
}
