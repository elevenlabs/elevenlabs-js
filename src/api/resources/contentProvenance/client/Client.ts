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
  BodyCheckWatermarkV1ContentProvenanceWatermarkPost,
  bodyCheckWatermarkV1ContentProvenanceWatermarkPostRequest,
} from '../types/BodyCheckWatermarkV1ContentProvenanceWatermarkPost';
import { WatermarkCheck, watermarkCheck } from '../../../types/WatermarkCheck';
import { HttpValidationError } from '../../../types/HttpValidationError';

export declare namespace ContentProvenanceClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for ContentProvenance operations.
 * Provides methods to interact with ContentProvenance-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ContentProvenanceClient extends BaseService {
  protected watermarkConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for watermark.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setWatermarkConfig(config: Partial<BaseClientOptions>): this {
    this.watermarkConfig = config;
    return this;
  }

  /**
   * Check an audio file for an embedded ElevenLabs watermark. This endpoint is in beta and may change.
   * @param {ElevenLabs.BodyCheckWatermarkV1ContentProvenanceWatermarkPost} request
   * @param {ContentProvenanceClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WatermarkCheck>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.contentProvenance.watermark({
   *         file: fs.createReadStream("/path/to/your/file")
   *     })
   */
  watermark(
    request: ElevenLabs.BodyCheckWatermarkV1ContentProvenanceWatermarkPost,
    requestOptions?: ContentProvenanceClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WatermarkCheck> {
    return HttpResponsePromise.fromPromise(this.__watermark(request, requestOptions));
  }
  private async __watermark(
    request: ElevenLabs.BodyCheckWatermarkV1ContentProvenanceWatermarkPost,
    requestOptions?: ContentProvenanceClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WatermarkCheck>> {
    const resolvedConfig = this.getResolvedConfig(this.watermarkConfig, requestOptions);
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
      .setPath('/v1/content-provenance/watermark')
      .setRequestSchema(bodyCheckWatermarkV1ContentProvenanceWatermarkPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: watermarkCheck,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WatermarkCheck>(_request);
  }
}
