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
import {
  SpeakerSeparationResponseModel,
  speakerSeparationResponseModel,
} from '../../../../../../../../../types/SpeakerSeparationResponseModel';
import { HttpValidationError } from '../../../../../../../../../types/HttpValidationError';
import {
  StartSpeakerSeparationResponseModel,
  startSpeakerSeparationResponseModel,
} from '../../../../../../../../../types/StartSpeakerSeparationResponseModel';
import { AudioClient } from '../resources/audio/client/Client';

export declare namespace SpeakersClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Speakers operations.
 * Provides methods to interact with Speakers-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SpeakersClient extends BaseService {
  protected _audio: AudioClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get audio(): AudioClient {
    return (this._audio ??= new AudioClient(this._options));
  }

  protected getConfig?: Partial<BaseClientOptions>;

  protected separateConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for separate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSeparateConfig(config: Partial<BaseClientOptions>): this {
    this.separateConfig = config;
    return this;
  }

  /**
   * Retrieve the status of the speaker separation process and the list of detected speakers if complete.
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {string} sampleId - Sample ID to be used
   * @param {SpeakersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.SpeakerSeparationResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.pvc.samples.speakers.get("21m00Tcm4TlvDq8ikWAM", "VW7YKqPnjY4h39yTbx2L")
   */
  get(
    voiceId: string,
    sampleId: string,
    requestOptions?: SpeakersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.SpeakerSeparationResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(voiceId, sampleId, requestOptions));
  }
  private async __get(
    voiceId: string,
    sampleId: string,
    requestOptions?: SpeakersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.SpeakerSeparationResponseModel>> {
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
      .setPath('/v1/voices/pvc/{voice_id}/samples/{sample_id}/speakers')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: speakerSeparationResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'voice_id',
        value: voiceId,
      })
      .addPathParam({
        key: 'sample_id',
        value: sampleId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.SpeakerSeparationResponseModel>(_request);
  }

  /**
   * Start speaker separation process for a sample
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {string} sampleId - Sample ID to be used
   * @param {SpeakersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.StartSpeakerSeparationResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.pvc.samples.speakers.separate("21m00Tcm4TlvDq8ikWAM", "VW7YKqPnjY4h39yTbx2L")
   */
  separate(
    voiceId: string,
    sampleId: string,
    requestOptions?: SpeakersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.StartSpeakerSeparationResponseModel> {
    return HttpResponsePromise.fromPromise(this.__separate(voiceId, sampleId, requestOptions));
  }
  private async __separate(
    voiceId: string,
    sampleId: string,
    requestOptions?: SpeakersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.StartSpeakerSeparationResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.separateConfig, requestOptions);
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
      .setPath('/v1/voices/pvc/{voice_id}/samples/{sample_id}/separate-speakers')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: startSpeakerSeparationResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'voice_id',
        value: voiceId,
      })
      .addPathParam({
        key: 'sample_id',
        value: sampleId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.StartSpeakerSeparationResponseModel>(
      _request,
    );
  }
}
