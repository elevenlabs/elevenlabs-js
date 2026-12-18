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
  BodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost,
  bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostRequest,
} from '../types/BodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost';
import {
  SipTrunkOutboundCallResponse,
  sipTrunkOutboundCallResponse,
} from '../../../../../types/SipTrunkOutboundCallResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';

export declare namespace SipTrunkClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for SipTrunk operations.
 * Provides methods to interact with SipTrunk-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SipTrunkClient extends BaseService {
  protected outboundCallConfig?: Partial<BaseClientOptions>;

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
   * Handle an outbound call via SIP trunk
   * @param {ElevenLabs.agents.BodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost} request
   * @param {SipTrunkClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.SipTrunkOutboundCallResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.sipTrunk.outboundCall({
   *         agentId: "agentId",
   *         agentPhoneNumberId: "agentPhoneNumberId",
   *         toNumber: "toNumber"
   *     })
   */
  outboundCall(
    request: ElevenLabs.agents.BodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost,
    requestOptions?: SipTrunkClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.SipTrunkOutboundCallResponse> {
    return HttpResponsePromise.fromPromise(this.__outboundCall(request, requestOptions));
  }
  private async __outboundCall(
    request: ElevenLabs.agents.BodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost,
    requestOptions?: SipTrunkClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.SipTrunkOutboundCallResponse>> {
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
      .setPath('/v1/convai/sip-trunk/outbound-call')
      .setRequestSchema(bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: sipTrunkOutboundCallResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.SipTrunkOutboundCallResponse>(_request);
  }
}
