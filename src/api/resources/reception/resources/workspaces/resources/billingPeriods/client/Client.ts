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
  ReceptionResellerWorkspacesBillingPeriodsResponse,
  receptionResellerWorkspacesBillingPeriodsResponse,
} from '../../../../../../../types/ReceptionResellerWorkspacesBillingPeriodsResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { GetBillingPeriodsRequest, ListBillingPeriodsRequest } from './requests';
import {
  ReceptionResellerWorkspaceBillingPeriods,
  receptionResellerWorkspaceBillingPeriods,
} from '../../../../../../../types/ReceptionResellerWorkspaceBillingPeriods';

export declare namespace BillingPeriodsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for BillingPeriods operations.
 * Provides methods to interact with BillingPeriods-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class BillingPeriodsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for list.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListConfig(config: Partial<BaseClientOptions>): this {
    this.listConfig = config;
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
   * Closed billing periods for each workspace attributed to the caller's reseller: the tier's allowance and what was used against it, as of the close. With cursor-based pagination over workspaces
   * @param {ElevenLabs.reception.workspaces.ListBillingPeriodsRequest} request
   * @param {BillingPeriodsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionResellerWorkspacesBillingPeriodsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.workspaces.billingPeriods.list()
   */
  list(
    request: ElevenLabs.reception.workspaces.ListBillingPeriodsRequest = {},
    requestOptions?: BillingPeriodsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionResellerWorkspacesBillingPeriodsResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.reception.workspaces.ListBillingPeriodsRequest = {},
    requestOptions?: BillingPeriodsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionResellerWorkspacesBillingPeriodsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.listConfig, requestOptions);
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
      .setPath('/v1/reception/reseller/workspaces/billing-periods')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionResellerWorkspacesBillingPeriodsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'periods',
        value: request.periods,
      })
      .addQueryParam({
        key: 'ended_after_unix',
        value: request.endedAfterUnix,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionResellerWorkspacesBillingPeriodsResponse>(
      _request,
    );
  }

  /**
   * Closed billing periods for one workspace
   * @param {string} workspaceId - ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.
   * @param {ElevenLabs.reception.workspaces.GetBillingPeriodsRequest} request
   * @param {BillingPeriodsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionResellerWorkspaceBillingPeriods>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.workspaces.billingPeriods.get("3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93")
   */
  get(
    workspaceId: string,
    request: ElevenLabs.reception.workspaces.GetBillingPeriodsRequest = {},
    requestOptions?: BillingPeriodsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionResellerWorkspaceBillingPeriods> {
    return HttpResponsePromise.fromPromise(this.__get(workspaceId, request, requestOptions));
  }
  private async __get(
    workspaceId: string,
    request: ElevenLabs.reception.workspaces.GetBillingPeriodsRequest = {},
    requestOptions?: BillingPeriodsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionResellerWorkspaceBillingPeriods>> {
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
      .setPath('/v1/reception/reseller/workspaces/{workspace_id}/billing-periods')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionResellerWorkspaceBillingPeriods,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'workspace_id',
        value: workspaceId,
      })
      .addQueryParam({
        key: 'periods',
        value: request.periods,
      })
      .addQueryParam({
        key: 'ended_after_unix',
        value: request.endedAfterUnix,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionResellerWorkspaceBillingPeriods>(
      _request,
    );
  }
}
