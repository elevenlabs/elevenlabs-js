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
  CreatePvcVoiceRequest,
  createPvcVoiceRequestRequest,
} from '../types/CreatePvcVoiceRequest';
import {
  AddVoiceResponseModel,
  addVoiceResponseModel,
} from '../../../../../types/AddVoiceResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  BodyEditPvcVoiceV1VoicesPvcVoiceIdPost,
  bodyEditPvcVoiceV1VoicesPvcVoiceIdPostRequest,
} from '../types/BodyEditPvcVoiceV1VoicesPvcVoiceIdPost';
import {
  BodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost,
  bodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPostRequest,
} from '../types/BodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost';
import {
  StartPvcVoiceTrainingResponseModel,
  startPvcVoiceTrainingResponseModel,
} from '../../../../../types/StartPvcVoiceTrainingResponseModel';
import { SamplesClient } from '../resources/samples/client/Client';
import { VerificationClient } from '../resources/verification/client/Client';

export declare namespace PvcClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Pvc operations.
 * Provides methods to interact with Pvc-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class PvcClient extends BaseService {
  protected _samples: SamplesClient | undefined;
  protected _verification: VerificationClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get samples(): SamplesClient {
    return (this._samples ??= new SamplesClient(this._options));
  }

  public get verification(): VerificationClient {
    return (this._verification ??= new VerificationClient(this._options));
  }

  protected createConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected trainConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for train.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setTrainConfig(config: Partial<BaseClientOptions>): this {
    this.trainConfig = config;
    return this;
  }

  /**
   * Creates a new PVC voice with metadata but no samples
   * @param {ElevenLabs.voices.CreatePvcVoiceRequest} request
   * @param {PvcClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddVoiceResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.pvc.create({
   *         name: "John Smith",
   *         language: "en"
   *     })
   */
  create(
    request: ElevenLabs.voices.CreatePvcVoiceRequest,
    requestOptions?: PvcClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddVoiceResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.voices.CreatePvcVoiceRequest,
    requestOptions?: PvcClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AddVoiceResponseModel>> {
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
      .setPath('/v1/voices/pvc')
      .setRequestSchema(createPvcVoiceRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: addVoiceResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AddVoiceResponseModel>(_request);
  }

  /**
   * Edit PVC voice metadata
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {ElevenLabs.voices.BodyEditPvcVoiceV1VoicesPvcVoiceIdPost} request
   * @param {PvcClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddVoiceResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.pvc.update("21m00Tcm4TlvDq8ikWAM", {})
   */
  update(
    voiceId: string,
    request: ElevenLabs.voices.BodyEditPvcVoiceV1VoicesPvcVoiceIdPost = {},
    requestOptions?: PvcClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddVoiceResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(voiceId, request, requestOptions));
  }
  private async __update(
    voiceId: string,
    request: ElevenLabs.voices.BodyEditPvcVoiceV1VoicesPvcVoiceIdPost = {},
    requestOptions?: PvcClient.RequestOptions,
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
        .setPath('/v1/voices/pvc/{voice_id}')
        .setRequestSchema(bodyEditPvcVoiceV1VoicesPvcVoiceIdPostRequest)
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
   * Start PVC training process for a voice.
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {ElevenLabs.voices.BodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost} request
   * @param {PvcClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.StartPvcVoiceTrainingResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.pvc.train("21m00Tcm4TlvDq8ikWAM", {})
   */
  train(
    voiceId: string,
    request: ElevenLabs.voices.BodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost = {},
    requestOptions?: PvcClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.StartPvcVoiceTrainingResponseModel> {
    return HttpResponsePromise.fromPromise(this.__train(voiceId, request, requestOptions));
  }
  private async __train(
    voiceId: string,
    request: ElevenLabs.voices.BodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost = {},
    requestOptions?: PvcClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.StartPvcVoiceTrainingResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.trainConfig, requestOptions);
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
        .setPath('/v1/voices/pvc/{voice_id}/train')
        .setRequestSchema(bodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPostRequest)
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: startPvcVoiceTrainingResponseModel,
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([422])
        .addPathParam({
          key: 'voice_id',
          value: voiceId,
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.StartPvcVoiceTrainingResponseModel>(_request);
  }
}
