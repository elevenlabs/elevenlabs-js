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
  ResellerWelcomeEmailResponse,
  resellerWelcomeEmailResponse,
} from '../../../../../types/ResellerWelcomeEmailResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  GetWelcomeEmailRequest,
  ResellerWelcomeCopyRequest,
  ResetWelcomeEmailRequest,
} from './requests';
import { resellerWelcomeCopyRequestRequest } from '../types/ResellerWelcomeCopyRequest';

export declare namespace WelcomeEmailClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for WelcomeEmail operations.
 * Provides methods to interact with WelcomeEmail-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class WelcomeEmailClient extends BaseService {
  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected resetConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for reset.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setResetConfig(config: Partial<BaseClientOptions>): this {
    this.resetConfig = config;
    return this;
  }

  /**
   * The welcome email sent to businesses you create for `language` (the current email language when left out), and whether it is the default
   * @param {ElevenLabs.reception.GetWelcomeEmailRequest} request
   * @param {WelcomeEmailClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ResellerWelcomeEmailResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.welcomeEmail.get()
   */
  get(
    request: ElevenLabs.reception.GetWelcomeEmailRequest = {},
    requestOptions?: WelcomeEmailClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ResellerWelcomeEmailResponse> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: ElevenLabs.reception.GetWelcomeEmailRequest = {},
    requestOptions?: WelcomeEmailClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ResellerWelcomeEmailResponse>> {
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
      .setPath('/v1/reception/reseller/welcome-email')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: resellerWelcomeEmailResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'language',
        value: request.language,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ResellerWelcomeEmailResponse>(_request);
  }

  /**
   * Replace the welcome email sent to businesses you create, for `language` (the current email language when left out). Each language keeps its own text.
   * @param {ElevenLabs.reception.ResellerWelcomeCopyRequest} request
   * @param {WelcomeEmailClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ResellerWelcomeEmailResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.welcomeEmail.update()
   */
  update(
    request: ElevenLabs.reception.ResellerWelcomeCopyRequest = {},
    requestOptions?: WelcomeEmailClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ResellerWelcomeEmailResponse> {
    return HttpResponsePromise.fromPromise(this.__update(request, requestOptions));
  }
  private async __update(
    request: ElevenLabs.reception.ResellerWelcomeCopyRequest = {},
    requestOptions?: WelcomeEmailClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ResellerWelcomeEmailResponse>> {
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
      .setMethod('PUT')
      .setPath('/v1/reception/reseller/welcome-email')
      .setRequestSchema(resellerWelcomeCopyRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: resellerWelcomeEmailResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'language',
        value: request.language,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        detailsTable: request.detailsTable,
        subject: request.subject,
        heading: request.heading,
        greeting: request.greeting,
        intro: request.intro,
        body: request.body,
        ctaLabel: request.ctaLabel,
        closing: request.closing,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ResellerWelcomeEmailResponse>(_request);
  }

  /**
   * Go back to the default welcome email for `language` (the current email language when left out)
   * @param {ElevenLabs.reception.ResetWelcomeEmailRequest} request
   * @param {WelcomeEmailClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ResellerWelcomeEmailResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.welcomeEmail.reset()
   */
  reset(
    request: ElevenLabs.reception.ResetWelcomeEmailRequest = {},
    requestOptions?: WelcomeEmailClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ResellerWelcomeEmailResponse> {
    return HttpResponsePromise.fromPromise(this.__reset(request, requestOptions));
  }
  private async __reset(
    request: ElevenLabs.reception.ResetWelcomeEmailRequest = {},
    requestOptions?: WelcomeEmailClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ResellerWelcomeEmailResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.resetConfig, requestOptions);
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
      .setPath('/v1/reception/reseller/welcome-email/reset')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: resellerWelcomeEmailResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'language',
        value: request.language,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ResellerWelcomeEmailResponse>(_request);
  }
}
