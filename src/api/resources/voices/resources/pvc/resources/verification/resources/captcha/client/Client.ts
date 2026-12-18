import * as core from '../../../../../../../../../../core';
import type * as ElevenLabs from '../../../../../../../../..';
import { BaseService } from '../../../../../../../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../../../../../../../http/types';
import { RequestBuilder } from '../../../../../../../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../../../../../../../http/serialization/base-serializer';
import { ElevenLabsError } from '../../../../../../../../../../http/errors/throwable-error';
import {
  HttpResponsePromise,
  WithRawResponse,
} from '../../../../../../../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../../../../../../../http/utils/supplier';
import { ElevenLabsEnvironment } from '../../../../../../../../../../http/environment';
import { HttpValidationError } from '../../../../../../../../../types/HttpValidationError';
import {
  BodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost,
  bodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPostRequest,
} from '../types/BodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost';
import {
  VerifyPvcVoiceCaptchaResponseModel,
  verifyPvcVoiceCaptchaResponseModel,
} from '../../../../../../../../../types/VerifyPvcVoiceCaptchaResponseModel';

export declare namespace CaptchaClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Captcha operations.
 * Provides methods to interact with Captcha-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class CaptchaClient extends BaseService {
  protected getConfig?: Partial<BaseClientOptions>;

  protected verifyConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for verify.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setVerifyConfig(config: Partial<BaseClientOptions>): this {
    this.verifyConfig = config;
    return this;
  }

  /**
   * Get captcha for PVC voice verification.
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {CaptchaClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ReadableStream<Uint8Array>>} - The captcha image for PVC voice verification.
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.pvc.verification.captcha.get("21m00Tcm4TlvDq8ikWAM")
   */
  get(
    voiceId: string,
    requestOptions?: CaptchaClient.RequestOptions,
  ): HttpResponsePromise<ReadableStream<Uint8Array>> {
    return HttpResponsePromise.fromPromise(this.__get(voiceId, requestOptions));
  }
  private async __get(
    voiceId: string,
    requestOptions?: CaptchaClient.RequestOptions,
  ): Promise<WithRawResponse<ReadableStream<Uint8Array>>> {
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
      .setPath('/v1/voices/pvc/{voice_id}/captcha')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Image,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'voice_id',
        value: voiceId,
      })
      .build();
    return this.client.callWithRawResponse<ReadableStream<Uint8Array>>(_request);
  }

  /**
   * Submit captcha verification for PVC voice.
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {ElevenLabs.voices.pvc.verification.BodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost} request
   * @param {CaptchaClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.VerifyPvcVoiceCaptchaResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.pvc.verification.captcha.verify("21m00Tcm4TlvDq8ikWAM", {
   *         recording: fs.createReadStream("/path/to/your/file")
   *     })
   */
  verify(
    voiceId: string,
    request: ElevenLabs.voices.pvc.verification.BodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost,
    requestOptions?: CaptchaClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.VerifyPvcVoiceCaptchaResponseModel> {
    return HttpResponsePromise.fromPromise(this.__verify(voiceId, request, requestOptions));
  }
  private async __verify(
    voiceId: string,
    request: ElevenLabs.voices.pvc.verification.BodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost,
    requestOptions?: CaptchaClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.VerifyPvcVoiceCaptchaResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.verifyConfig, requestOptions);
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
      .setPath('/v1/voices/pvc/{voice_id}/captcha')
      .setRequestSchema(bodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: verifyPvcVoiceCaptchaResponseModel,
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
    return this.client.callWithRawResponse<ElevenLabs.VerifyPvcVoiceCaptchaResponseModel>(_request);
  }
}
