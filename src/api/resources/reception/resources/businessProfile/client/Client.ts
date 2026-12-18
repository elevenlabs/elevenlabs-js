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
  ReceptionAgentInfoResponse,
  receptionAgentInfoResponse,
} from '../../../../../types/ReceptionAgentInfoResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { GetBusinessProfileRequest, ReceptionUpdateAgentInfoRequest } from './requests';
import { receptionUpdateAgentInfoRequestRequest } from '../types/ReceptionUpdateAgentInfoRequest';

export declare namespace BusinessProfileClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for BusinessProfile operations.
 * Provides methods to interact with BusinessProfile-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class BusinessProfileClient extends BaseService {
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
   * Get the business profile the receptionists answer from, with the current time in the business's timezone.
   * @param {ElevenLabs.reception.GetBusinessProfileRequest} request
   * @param {BusinessProfileClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionAgentInfoResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.businessProfile.get({
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  get(
    request: ElevenLabs.reception.GetBusinessProfileRequest,
    requestOptions?: BusinessProfileClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionAgentInfoResponse> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: ElevenLabs.reception.GetBusinessProfileRequest,
    requestOptions?: BusinessProfileClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionAgentInfoResponse>> {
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
      .setPath('/v1/reception/agent-info')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionAgentInfoResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionAgentInfoResponse>(_request);
  }

  /**
   * Update the business profile. Every receptionist is updated to match.
   * @param {ElevenLabs.reception.ReceptionUpdateAgentInfoRequest} request
   * @param {BusinessProfileClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionAgentInfoResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.businessProfile.update({
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  update(
    request: ElevenLabs.reception.ReceptionUpdateAgentInfoRequest,
    requestOptions?: BusinessProfileClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionAgentInfoResponse> {
    return HttpResponsePromise.fromPromise(this.__update(request, requestOptions));
  }
  private async __update(
    request: ElevenLabs.reception.ReceptionUpdateAgentInfoRequest,
    requestOptions?: BusinessProfileClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionAgentInfoResponse>> {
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
      .setPath('/v1/reception/agent-info')
      .setRequestSchema(receptionUpdateAgentInfoRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionAgentInfoResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        businessName: request.businessName,
        businessCountry: request.businessCountry,
        businessDescription: request.businessDescription,
        timezone: request.timezone,
        currency: request.currency,
        operatingHours: request.operatingHours,
        toolCallSound: request.toolCallSound,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionAgentInfoResponse>(_request);
  }
}
