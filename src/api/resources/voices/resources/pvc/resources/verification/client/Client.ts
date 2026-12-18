import * as core from '../../../../../../../../core';
import type * as ElevenLabs from '../../../../../../..';
import { BaseService } from '../../../../../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../../../../../http/types';
import { RequestBuilder } from '../../../../../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../../../../../http/serialization/base-serializer';
import { ElevenLabsError } from '../../../../../../../../http/errors/throwable-error';
import {
  HttpResponsePromise,
  WithRawResponse,
} from '../../../../../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../../../../../http/utils/supplier';
import { ElevenLabsEnvironment } from '../../../../../../../../http/environment';
import {
  BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost,
  bodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPostRequest,
} from '../types/BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost';
import {
  RequestPvcManualVerificationResponseModel,
  requestPvcManualVerificationResponseModel,
} from '../../../../../../../types/RequestPvcManualVerificationResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { CaptchaClient } from '../resources/captcha/client/Client';

export declare namespace VerificationClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Verification operations.
 * Provides methods to interact with Verification-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class VerificationClient extends BaseService {
  protected _captcha: CaptchaClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get captcha(): CaptchaClient {
    return (this._captcha ??= new CaptchaClient(this._options));
  }

  protected requestConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for request.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRequestConfig(config: Partial<BaseClientOptions>): this {
    this.requestConfig = config;
    return this;
  }

  /**
   * Request manual verification for a PVC voice.
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {ElevenLabs.voices.pvc.BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost} request
   * @param {VerificationClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.RequestPvcManualVerificationResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.pvc.verification.request("21m00Tcm4TlvDq8ikWAM", {
   *         files: [fs.createReadStream("/path/to/your/file")]
   *     })
   */
  request(
    voiceId: string,
    request: ElevenLabs.voices.pvc.BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost,
    requestOptions?: VerificationClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.RequestPvcManualVerificationResponseModel> {
    return HttpResponsePromise.fromPromise(this.__request(voiceId, request, requestOptions));
  }
  private async __request(
    voiceId: string,
    request: ElevenLabs.voices.pvc.BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost,
    requestOptions?: VerificationClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.RequestPvcManualVerificationResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.requestConfig, requestOptions);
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
      .setPath('/v1/voices/pvc/{voice_id}/verification')
      .setRequestSchema(bodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: requestPvcManualVerificationResponseModel,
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
    return this.client.callWithRawResponse<ElevenLabs.RequestPvcManualVerificationResponseModel>(
      _request,
    );
  }
}
