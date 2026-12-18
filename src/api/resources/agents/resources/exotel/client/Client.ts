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
  BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost,
  bodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostRequest,
} from '../types/BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost';
import {
  ExotelOutboundCallResponse,
  exotelOutboundCallResponse,
} from '../../../../../types/ExotelOutboundCallResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';

export declare namespace ExotelClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Exotel operations.
 * Provides methods to interact with Exotel-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ExotelClient extends BaseService {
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
   * Handle an outbound call via Exotel Connect API
   * @param {ElevenLabs.agents.BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost} request
   * @param {ExotelClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ExotelOutboundCallResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.exotel.outboundCall({
   *         agentId: "agentId",
   *         agentPhoneNumberId: "agentPhoneNumberId",
   *         toNumber: "toNumber"
   *     })
   */
  outboundCall(
    request: ElevenLabs.agents.BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost,
    requestOptions?: ExotelClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ExotelOutboundCallResponse> {
    return HttpResponsePromise.fromPromise(this.__outboundCall(request, requestOptions));
  }
  private async __outboundCall(
    request: ElevenLabs.agents.BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost,
    requestOptions?: ExotelClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ExotelOutboundCallResponse>> {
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
      .setPath('/v1/convai/exotel/outbound-call')
      .setRequestSchema(bodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: exotelOutboundCallResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ExotelOutboundCallResponse>(_request);
  }
}
