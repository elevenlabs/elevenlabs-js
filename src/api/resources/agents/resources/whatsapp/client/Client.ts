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
  BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost,
  bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostRequest,
} from '../types/BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost';
import {
  WhatsAppOutboundCallResponse,
  whatsAppOutboundCallResponse,
} from '../../../../../types/WhatsAppOutboundCallResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost,
  bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostRequest,
} from '../types/BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost';
import {
  WhatsAppOutboundMessageResponse,
  whatsAppOutboundMessageResponse,
} from '../../../../../types/WhatsAppOutboundMessageResponse';

export declare namespace WhatsappClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Whatsapp operations.
 * Provides methods to interact with Whatsapp-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class WhatsappClient extends BaseService {
  protected outboundCallConfig?: Partial<BaseClientOptions>;

  protected outboundMessageConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for outboundMessage.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setOutboundMessageConfig(config: Partial<BaseClientOptions>): this {
    this.outboundMessageConfig = config;
    return this;
  }

  /**
   * Make an outbound call via WhatsApp
   * @param {ElevenLabs.agents.BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost} request
   * @param {WhatsappClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WhatsAppOutboundCallResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.whatsapp.outboundCall({
   *         whatsappPhoneNumberId: "whatsappPhoneNumberId",
   *         whatsappUserId: "whatsappUserId",
   *         whatsappCallPermissionRequestTemplateName: "whatsappCallPermissionRequestTemplateName",
   *         whatsappCallPermissionRequestTemplateLanguageCode: "whatsappCallPermissionRequestTemplateLanguageCode",
   *         agentId: "agentId"
   *     })
   */
  outboundCall(
    request: ElevenLabs.agents.BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost,
    requestOptions?: WhatsappClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WhatsAppOutboundCallResponse> {
    return HttpResponsePromise.fromPromise(this.__outboundCall(request, requestOptions));
  }
  private async __outboundCall(
    request: ElevenLabs.agents.BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost,
    requestOptions?: WhatsappClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WhatsAppOutboundCallResponse>> {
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
      .setPath('/v1/convai/whatsapp/outbound-call')
      .setRequestSchema(bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: whatsAppOutboundCallResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WhatsAppOutboundCallResponse>(_request);
  }

  /**
   * Send an outbound message via WhatsApp
   * @param {ElevenLabs.agents.BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost} request
   * @param {WhatsappClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WhatsAppOutboundMessageResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.whatsapp.outboundMessage({
   *         whatsappPhoneNumberId: "whatsappPhoneNumberId",
   *         whatsappUserId: "whatsappUserId",
   *         templateName: "templateName",
   *         templateLanguageCode: "templateLanguageCode",
   *         templateParams: [{
   *             parameters: [{}]
   *         }],
   *         agentId: "agentId"
   *     })
   */
  outboundMessage(
    request: ElevenLabs.agents.BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost,
    requestOptions?: WhatsappClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WhatsAppOutboundMessageResponse> {
    return HttpResponsePromise.fromPromise(this.__outboundMessage(request, requestOptions));
  }
  private async __outboundMessage(
    request: ElevenLabs.agents.BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost,
    requestOptions?: WhatsappClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WhatsAppOutboundMessageResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.outboundMessageConfig, requestOptions);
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
      .setPath('/v1/convai/whatsapp/outbound-message')
      .setRequestSchema(
        bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostRequest,
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: whatsAppOutboundMessageResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WhatsAppOutboundMessageResponse>(_request);
  }
}
