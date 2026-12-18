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
  VoiceSampleVisualWaveformResponseModel,
  voiceSampleVisualWaveformResponseModel,
} from '../../../../../../../../../types/VoiceSampleVisualWaveformResponseModel';
import { HttpValidationError } from '../../../../../../../../../types/HttpValidationError';

export declare namespace WaveformClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Waveform operations.
 * Provides methods to interact with Waveform-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class WaveformClient extends BaseService {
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
   * Retrieve the visual waveform of a voice sample.
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {string} sampleId - Sample ID to be used
   * @param {WaveformClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.VoiceSampleVisualWaveformResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.pvc.samples.waveform.get("21m00Tcm4TlvDq8ikWAM", "VW7YKqPnjY4h39yTbx2L")
   */
  get(
    voiceId: string,
    sampleId: string,
    requestOptions?: WaveformClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.VoiceSampleVisualWaveformResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(voiceId, sampleId, requestOptions));
  }
  private async __get(
    voiceId: string,
    sampleId: string,
    requestOptions?: WaveformClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.VoiceSampleVisualWaveformResponseModel>> {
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
      .setPath('/v1/voices/pvc/{voice_id}/samples/{sample_id}/waveform')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: voiceSampleVisualWaveformResponseModel,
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
    return this.client.callWithRawResponse<ElevenLabs.VoiceSampleVisualWaveformResponseModel>(
      _request,
    );
  }
}
