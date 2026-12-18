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
  BodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost,
  bodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPostRequest,
} from '../types/BodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost';
import { VoiceSample, voiceSample } from '../../../../../../../types/VoiceSample';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import {
  BodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost,
  bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostRequest,
} from '../types/BodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost';
import {
  AddVoiceResponseModel,
  addVoiceResponseModel,
} from '../../../../../../../types/AddVoiceResponseModel';
import {
  DeleteVoiceSampleResponseModel,
  deleteVoiceSampleResponseModel,
} from '../../../../../../../types/DeleteVoiceSampleResponseModel';
import { AudioClient } from '../resources/audio/client/Client';
import { SpeakersClient } from '../resources/speakers/client/Client';
import { WaveformClient } from '../resources/waveform/client/Client';

export declare namespace SamplesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Samples operations.
 * Provides methods to interact with Samples-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SamplesClient extends BaseService {
  protected _audio: AudioClient | undefined;
  protected _speakers: SpeakersClient | undefined;
  protected _waveform: WaveformClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get audio(): AudioClient {
    return (this._audio ??= new AudioClient(this._options));
  }

  public get speakers(): SpeakersClient {
    return (this._speakers ??= new SpeakersClient(this._options));
  }

  public get waveform(): WaveformClient {
    return (this._waveform ??= new WaveformClient(this._options));
  }

  protected createConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for update.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.updateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Add audio samples to a PVC voice
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {ElevenLabs.voices.pvc.BodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost} request
   * @param {SamplesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.VoiceSample[]>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.pvc.samples.create("21m00Tcm4TlvDq8ikWAM", {
   *         files: [fs.createReadStream("/path/to/your/file")]
   *     })
   */
  create(
    voiceId: string,
    request: ElevenLabs.voices.pvc.BodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost,
    requestOptions?: SamplesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.VoiceSample[]> {
    return HttpResponsePromise.fromPromise(this.__create(voiceId, request, requestOptions));
  }
  private async __create(
    voiceId: string,
    request: ElevenLabs.voices.pvc.BodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost,
    requestOptions?: SamplesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.VoiceSample[]>> {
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
      .setPath('/v1/voices/pvc/{voice_id}/samples')
      .setRequestSchema(bodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: core.serialization.list(voiceSample),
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
    return this.client.callWithRawResponse<ElevenLabs.VoiceSample[]>(_request);
  }

  /**
   * Update a PVC voice sample - apply noise removal, select speaker, change trim times or file name.
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {string} sampleId - Sample ID to be used
   * @param {ElevenLabs.voices.pvc.BodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost} request
   * @param {SamplesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddVoiceResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.pvc.samples.update("21m00Tcm4TlvDq8ikWAM", "VW7YKqPnjY4h39yTbx2L", {})
   */
  update(
    voiceId: string,
    sampleId: string,
    request: ElevenLabs.voices.pvc.BodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost = {},
    requestOptions?: SamplesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddVoiceResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__update(voiceId, sampleId, request, requestOptions),
    );
  }
  private async __update(
    voiceId: string,
    sampleId: string,
    request: ElevenLabs.voices.pvc.BodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost = {},
    requestOptions?: SamplesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AddVoiceResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.updateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'xi-api-key': resolvedConfig.apiKey ?? process.env?.['ELEVENLABS_API_KEY'],
      ...resolvedConfig.headers,
    });
    const _request = await (async () => {
      let _requestBuilder = new RequestBuilder()
        .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
        .setBaseUrl(resolvedBaseUrl)
        .setMethod('POST')
        .setPath('/v1/voices/pvc/{voice_id}/samples/{sample_id}')
        .setRequestSchema(bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostRequest)
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: addVoiceResponseModel,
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
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.AddVoiceResponseModel>(_request);
  }

  /**
   * Delete a sample from a PVC voice.
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {string} sampleId - Sample ID to be used
   * @param {SamplesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DeleteVoiceSampleResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.pvc.samples.delete("21m00Tcm4TlvDq8ikWAM", "VW7YKqPnjY4h39yTbx2L")
   */
  delete(
    voiceId: string,
    sampleId: string,
    requestOptions?: SamplesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DeleteVoiceSampleResponseModel> {
    return HttpResponsePromise.fromPromise(this.__delete(voiceId, sampleId, requestOptions));
  }
  private async __delete(
    voiceId: string,
    sampleId: string,
    requestOptions?: SamplesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DeleteVoiceSampleResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.deleteConfig, requestOptions);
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
      .setMethod('DELETE')
      .setPath('/v1/voices/pvc/{voice_id}/samples/{sample_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: deleteVoiceSampleResponseModel,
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
    return this.client.callWithRawResponse<ElevenLabs.DeleteVoiceSampleResponseModel>(_request);
  }
}
