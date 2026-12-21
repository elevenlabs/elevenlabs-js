import * as core from '../../../../../../../../../../../../core';
import type * as ElevenLabs from '../../../../../../../../../../..';
import { BaseService } from '../../../../../../../../../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../../../../../../../../../http/types';
import { RequestBuilder } from '../../../../../../../../../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../../../../../../../../../http/serialization/base-serializer';
import { ElevenLabsError } from '../../../../../../../../../../../../http/errors/throwable-error';
import {
  HttpResponsePromise,
  WithRawResponse,
} from '../../../../../../../../../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../../../../../../../../../http/utils/supplier';
import { ElevenLabsEnvironment } from '../../../../../../../../../../../../http/environment';
import {
  SpeakerAudioResponseModel,
  speakerAudioResponseModel,
} from '../../../../../../../../../../../types/SpeakerAudioResponseModel';
import { HttpValidationError } from '../../../../../../../../../../../types/HttpValidationError';

export declare namespace AudioClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Audio operations.
 * Provides methods to interact with Audio-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AudioClient extends BaseService {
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
   * Retrieve the separated audio for a specific speaker.
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {string} sampleId - Sample ID to be used
   * @param {string} speakerId - Speaker ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id}/samples/{sample_id}/speakers to list all the available speakers for a sample.
   * @param {AudioClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.SpeakerAudioResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.pvc.samples.speakers.audio.get("21m00Tcm4TlvDq8ikWAM", "VW7YKqPnjY4h39yTbx2L", "VW7YKqPnjY4h39yTbx2L")
   */
  get(
    voiceId: string,
    sampleId: string,
    speakerId: string,
    requestOptions?: AudioClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.SpeakerAudioResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__get(voiceId, sampleId, speakerId, requestOptions),
    );
  }
  private async __get(
    voiceId: string,
    sampleId: string,
    speakerId: string,
    requestOptions?: AudioClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.SpeakerAudioResponseModel>> {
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
      .setPath('/v1/voices/pvc/{voice_id}/samples/{sample_id}/speakers/{speaker_id}/audio')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: speakerAudioResponseModel,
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
      .addPathParam({
        key: 'speaker_id',
        value: speakerId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.SpeakerAudioResponseModel>(_request);
  }
}
