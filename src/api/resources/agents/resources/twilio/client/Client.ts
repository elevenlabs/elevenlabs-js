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
  BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost,
  bodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPostRequest,
} from '../types/BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost';
import {
  TwilioOutboundCallResponse,
  twilioOutboundCallResponse,
} from '../../../../../types/TwilioOutboundCallResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  BodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost,
  bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPostRequest,
} from '../types/BodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost';

export declare namespace TwilioClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Twilio operations.
 * Provides methods to interact with Twilio-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TwilioClient extends BaseService {
  protected outboundCallConfig?: Partial<BaseClientOptions>;

  protected registerCallConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for outboundCall.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setOutboundCallConfig(config: Partial<BaseClientOptions>): this {
    this.outboundCallConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for registerCall.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRegisterCallConfig(config: Partial<BaseClientOptions>): this {
    this.registerCallConfig = config;
    return this;
  }

  /**
   * Handle an outbound call via Twilio
   * @param {ElevenLabs.agents.BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost} request
   * @param {TwilioClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.TwilioOutboundCallResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.twilio.outboundCall({
   *         agentId: "agentId",
   *         agentPhoneNumberId: "agentPhoneNumberId",
   *         toNumber: "toNumber"
   *     })
   */
  outboundCall(
    request: ElevenLabs.agents.BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost,
    requestOptions?: TwilioClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.TwilioOutboundCallResponse> {
    return HttpResponsePromise.fromPromise(this.__outboundCall(request, requestOptions));
  }
  private async __outboundCall(
    request: ElevenLabs.agents.BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost,
    requestOptions?: TwilioClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.TwilioOutboundCallResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.outboundCallConfig, requestOptions);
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
      .setPath('/v1/convai/twilio/outbound-call')
      .setRequestSchema(bodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: twilioOutboundCallResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.TwilioOutboundCallResponse>(_request);
  }

  /**
   * Register a Twilio call and return TwiML to connect the call
   * @param {ElevenLabs.agents.BodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost} request
   * @param {TwilioClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<string>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.twilio.registerCall({
   *         agentId: "agentId",
   *         fromNumber: "fromNumber",
   *         toNumber: "toNumber"
   *     })
   */
  registerCall(
    request: ElevenLabs.agents.BodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost,
    requestOptions?: TwilioClient.RequestOptions,
  ): HttpResponsePromise<string> {
    return HttpResponsePromise.fromPromise(this.__registerCall(request, requestOptions));
  }
  private async __registerCall(
    request: ElevenLabs.agents.BodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost,
    requestOptions?: TwilioClient.RequestOptions,
  ): Promise<WithRawResponse<string>> {
    const resolvedConfig = this.getResolvedConfig(this.registerCallConfig, requestOptions);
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
      .setPath('/v1/convai/twilio/register-call')
      .setRequestSchema(bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.string(),
        contentType: ContentType.Text,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<string>(_request);
  }
}
