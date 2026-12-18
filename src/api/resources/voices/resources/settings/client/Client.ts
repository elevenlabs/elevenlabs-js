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
  VoiceSettings,
  voiceSettings,
  voiceSettingsRequest,
} from '../../../../../types/VoiceSettings';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  EditVoiceSettingsResponseModel,
  editVoiceSettingsResponseModel,
} from '../../../../../types/EditVoiceSettingsResponseModel';

export declare namespace SettingsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Settings operations.
 * Provides methods to interact with Settings-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SettingsClient extends BaseService {
  protected getDefaultConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for getDefault.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetDefaultConfig(config: Partial<BaseClientOptions>): this {
    this.getDefaultConfig = config;
    return this;
  }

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
   * Sets method-level configuration for update.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.updateConfig = config;
    return this;
  }

  /**
   * Gets the default settings for voices. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.
   * @param {SettingsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.VoiceSettings>} - Successful Response
   *
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.settings.getDefault()
   */
  getDefault(
    requestOptions?: SettingsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.VoiceSettings> {
    return HttpResponsePromise.fromPromise(this.__getDefault(requestOptions));
  }
  private async __getDefault(
    requestOptions?: SettingsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.VoiceSettings>> {
    const resolvedConfig = this.getResolvedConfig(this.getDefaultConfig, requestOptions);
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
      .setPath('/v1/voices/settings/default')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: voiceSettings,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([])
      .build();
    return this.client.callWithRawResponse<ElevenLabs.VoiceSettings>(_request);
  }

  /**
   * Returns the settings for a specific voice. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.
   * @param {string} voiceId - Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
   * @param {SettingsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.VoiceSettings>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.settings.get("21m00Tcm4TlvDq8ikWAM")
   */
  get(
    voiceId: string,
    requestOptions?: SettingsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.VoiceSettings> {
    return HttpResponsePromise.fromPromise(this.__get(voiceId, requestOptions));
  }
  private async __get(
    voiceId: string,
    requestOptions?: SettingsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.VoiceSettings>> {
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
      .setPath('/v1/voices/{voice_id}/settings')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: voiceSettings,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'voice_id',
        value: voiceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.VoiceSettings>(_request);
  }

  /**
   * Edit your settings for a specific voice. "similarity_boost" corresponds to "Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.
   * @param {string} voiceId - ID of the voice to be used. You can use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.
   * @param {ElevenLabs.VoiceSettings} request
   * @param {SettingsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.EditVoiceSettingsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.voices.settings.update("21m00Tcm4TlvDq8ikWAM", {})
   */
  update(
    voiceId: string,
    request: ElevenLabs.VoiceSettings = {},
    requestOptions?: SettingsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.EditVoiceSettingsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(voiceId, request, requestOptions));
  }
  private async __update(
    voiceId: string,
    request: ElevenLabs.VoiceSettings = {},
    requestOptions?: SettingsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.EditVoiceSettingsResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.updateConfig, requestOptions);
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
      .setPath('/v1/voices/{voice_id}/settings/edit')
      .setRequestSchema(voiceSettingsRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: editVoiceSettingsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'voice_id',
        value: voiceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.EditVoiceSettingsResponseModel>(_request);
  }
}
