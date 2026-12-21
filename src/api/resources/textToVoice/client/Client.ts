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
  BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost,
  bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostRequest,
} from '../types/BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost';
import { Voice, voice } from '../../../types/Voice';
import { HttpValidationError } from '../../../types/HttpValidationError';
import { voiceDesignRequestModelRequest } from '../types/VoiceDesignRequestModel';
import {
  VoiceDesignPreviewResponse,
  voiceDesignPreviewResponse,
} from '../../../types/VoiceDesignPreviewResponse';
import { VoiceDesignRequestModel, VoiceRemixRequestModel } from './requests';
import { voiceRemixRequestModelRequest } from '../types/VoiceRemixRequestModel';
import { PreviewClient } from '../resources/preview/client/Client';

export declare namespace TextToVoiceClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for TextToVoice operations.
 * Provides methods to interact with TextToVoice-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TextToVoiceClient extends BaseService {
  protected _preview: PreviewClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get preview(): PreviewClient {
    return (this._preview ??= new PreviewClient(this._options));
  }

  protected createConfig?: Partial<BaseClientOptions>;

  protected designConfig?: Partial<BaseClientOptions>;

  protected remixConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for design.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDesignConfig(config: Partial<BaseClientOptions>): this {
    this.designConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for remix.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRemixConfig(config: Partial<BaseClientOptions>): this {
    this.remixConfig = config;
    return this;
  }

  /**
   * Create a voice from previously generated voice preview. This endpoint should be called after you fetched a generated_voice_id using POST /v1/text-to-voice/design or POST /v1/text-to-voice/:voice_id/remix.
   * @param {ElevenLabs.BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost} request
   * @param {TextToVoiceClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.Voice>} - Successful Response
   *
   * @throws {@link ElevenLabs.ConflictError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.textToVoice.create({
   *         voiceName: "Sassy squeaky mouse",
   *         voiceDescription: "A sassy squeaky mouse",
   *         generatedVoiceId: "37HceQefKmEi3bGovXjL"
   *     })
   */
  create(
    request: ElevenLabs.BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost,
    requestOptions?: TextToVoiceClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.Voice> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost,
    requestOptions?: TextToVoiceClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.Voice>> {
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
      .setPath('/v1/text-to-voice')
      .setRequestSchema(bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: voice,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([409, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.Voice>(_request);
  }

  /**
   * Design a voice via a prompt. This method returns a list of voice previews. Each preview has a generated_voice_id and a sample of the voice as base64 encoded mp3 audio. To create a voice use the generated_voice_id of the preferred preview with the /v1/text-to-voice endpoint.
   * @param {ElevenLabs.VoiceDesignRequestModel} request
   * @param {TextToVoiceClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.VoiceDesignPreviewResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.ConflictError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.textToVoice.design({
   *         voiceDescription: "A sassy squeaky mouse"
   *     })
   */
  design(
    request: ElevenLabs.VoiceDesignRequestModel,
    requestOptions?: TextToVoiceClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.VoiceDesignPreviewResponse> {
    return HttpResponsePromise.fromPromise(this.__design(request, requestOptions));
  }
  private async __design(
    request: ElevenLabs.VoiceDesignRequestModel,
    requestOptions?: TextToVoiceClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.VoiceDesignPreviewResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.designConfig, requestOptions);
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
      .setPath('/v1/text-to-voice/design')
      .setRequestSchema(voiceDesignRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: voiceDesignPreviewResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([409, 422])
      .addQueryParam({
        key: 'output_format',
        value: request.outputFormat,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        voiceDescription: request.voiceDescription,
        modelId: request.modelId,
        text: request.text,
        autoGenerateText: request.autoGenerateText,
        loudness: request.loudness,
        seed: request.seed,
        guidanceScale: request.guidanceScale,
        streamPreviews: request.streamPreviews,
        shouldEnhance: request.shouldEnhance,
        remixingSessionId: request.remixingSessionId,
        remixingSessionIterationId: request.remixingSessionIterationId,
        quality: request.quality,
        referenceAudioBase64: request.referenceAudioBase64,
        promptStrength: request.promptStrength,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.VoiceDesignPreviewResponse>(_request);
  }

  /**
   * Remix an existing voice via a prompt. This method returns a list of voice previews. Each preview has a generated_voice_id and a sample of the voice as base64 encoded mp3 audio. To create a voice use the generated_voice_id of the preferred preview with the /v1/text-to-voice endpoint.
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {ElevenLabs.VoiceRemixRequestModel} request
   * @param {TextToVoiceClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.VoiceDesignPreviewResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.ConflictError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.textToVoice.remix("21m00Tcm4TlvDq8ikWAM", {
   *         voiceDescription: "Make the voice have a higher pitch."
   *     })
   */
  remix(
    voiceId: string,
    request: ElevenLabs.VoiceRemixRequestModel,
    requestOptions?: TextToVoiceClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.VoiceDesignPreviewResponse> {
    return HttpResponsePromise.fromPromise(this.__remix(voiceId, request, requestOptions));
  }
  private async __remix(
    voiceId: string,
    request: ElevenLabs.VoiceRemixRequestModel,
    requestOptions?: TextToVoiceClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.VoiceDesignPreviewResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.remixConfig, requestOptions);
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
      .setPath('/v1/text-to-voice/{voice_id}/remix')
      .setRequestSchema(voiceRemixRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: voiceDesignPreviewResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([409, 422])
      .addPathParam({
        key: 'voice_id',
        value: voiceId,
      })
      .addQueryParam({
        key: 'output_format',
        value: request.outputFormat,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        voiceDescription: request.voiceDescription,
        text: request.text,
        autoGenerateText: request.autoGenerateText,
        loudness: request.loudness,
        seed: request.seed,
        guidanceScale: request.guidanceScale,
        streamPreviews: request.streamPreviews,
        remixingSessionId: request.remixingSessionId,
        remixingSessionIterationId: request.remixingSessionIterationId,
        promptStrength: request.promptStrength,
        modelId: request.modelId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.VoiceDesignPreviewResponse>(_request);
  }
}
