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
  GetConvAiDashboardSettingsResponseModel,
  getConvAiDashboardSettingsResponseModel,
} from '../../../../../../../types/GetConvAiDashboardSettingsResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import {
  PatchConvAiDashboardSettingsRequest,
  patchConvAiDashboardSettingsRequestRequest,
} from '../types/PatchConvAiDashboardSettingsRequest';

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
  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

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
   * Retrieve Convai dashboard settings for the workspace
   * @param {SettingsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetConvAiDashboardSettingsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.dashboard.settings.get()
   */
  get(
    requestOptions?: SettingsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetConvAiDashboardSettingsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(requestOptions));
  }
  private async __get(
    requestOptions?: SettingsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetConvAiDashboardSettingsResponseModel>> {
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
      .setPath('/v1/convai/settings/dashboard')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getConvAiDashboardSettingsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetConvAiDashboardSettingsResponseModel>(
      _request,
    );
  }

  /**
   * Update Convai dashboard settings for the workspace
   * @param {ElevenLabs.agents.dashboard.PatchConvAiDashboardSettingsRequest} request
   * @param {SettingsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetConvAiDashboardSettingsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.dashboard.settings.update({})
   */
  update(
    request: ElevenLabs.agents.dashboard.PatchConvAiDashboardSettingsRequest = {},
    requestOptions?: SettingsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetConvAiDashboardSettingsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(request, requestOptions));
  }
  private async __update(
    request: ElevenLabs.agents.dashboard.PatchConvAiDashboardSettingsRequest = {},
    requestOptions?: SettingsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetConvAiDashboardSettingsResponseModel>> {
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
      .setMethod('PATCH')
      .setPath('/v1/convai/settings/dashboard')
      .setRequestSchema(patchConvAiDashboardSettingsRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getConvAiDashboardSettingsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetConvAiDashboardSettingsResponseModel>(
      _request,
    );
  }
}
