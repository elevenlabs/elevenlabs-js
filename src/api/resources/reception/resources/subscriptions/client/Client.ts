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
  AssignResellerTierRequest,
  assignResellerTierRequestRequest,
} from '../types/AssignResellerTierRequest';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  ChangeResellerTierRequest,
  changeResellerTierRequestRequest,
} from '../types/ChangeResellerTierRequest';

export declare namespace SubscriptionsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Subscriptions operations.
 * Provides methods to interact with Subscriptions-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SubscriptionsClient extends BaseService {
  protected assignConfig?: Partial<BaseClientOptions>;

  protected changeConfig?: Partial<BaseClientOptions>;

  protected unassignConfig?: Partial<BaseClientOptions>;

  protected restoreConfig?: Partial<BaseClientOptions>;

  protected cancelPendingDowngradeConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for assign.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAssignConfig(config: Partial<BaseClientOptions>): this {
    this.assignConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for change.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setChangeConfig(config: Partial<BaseClientOptions>): this {
    this.changeConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for unassign.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUnassignConfig(config: Partial<BaseClientOptions>): this {
    this.unassignConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for restore.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRestoreConfig(config: Partial<BaseClientOptions>): this {
    this.restoreConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for cancelPendingDowngrade.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCancelPendingDowngradeConfig(config: Partial<BaseClientOptions>): this {
    this.cancelPendingDowngradeConfig = config;
    return this;
  }

  /**
   * Subscribe a reseller-attributed workspace to one of the reseller's tiers
   * @param {string} workspaceId - ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.
   * @param {ElevenLabs.reception.AssignResellerTierRequest} request
   * @param {SubscriptionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, string>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.subscriptions.assign("3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93", {
   *         tierId: "tierId"
   *     })
   */
  assign(
    workspaceId: string,
    request: ElevenLabs.reception.AssignResellerTierRequest,
    requestOptions?: SubscriptionsClient.RequestOptions,
  ): HttpResponsePromise<Record<string, string>> {
    return HttpResponsePromise.fromPromise(this.__assign(workspaceId, request, requestOptions));
  }
  private async __assign(
    workspaceId: string,
    request: ElevenLabs.reception.AssignResellerTierRequest,
    requestOptions?: SubscriptionsClient.RequestOptions,
  ): Promise<WithRawResponse<Record<string, string>>> {
    const resolvedConfig = this.getResolvedConfig(this.assignConfig, requestOptions);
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
      .setPath('/v1/reception/reseller/workspaces/{workspace_id}/subscription')
      .setRequestSchema(assignResellerTierRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), core.serialization.string()),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'workspace_id',
        value: workspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Record<string, string>>(_request);
  }

  /**
   * Move a reseller-attributed workspace between the reseller's tiers. Upgrades apply immediately; downgrades and lateral moves take effect at the end of the billing period.
   * @param {string} workspaceId - ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.
   * @param {ElevenLabs.reception.ChangeResellerTierRequest} request
   * @param {SubscriptionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, string>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.subscriptions.change("3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93", {
   *         tierId: "tierId"
   *     })
   */
  change(
    workspaceId: string,
    request: ElevenLabs.reception.ChangeResellerTierRequest,
    requestOptions?: SubscriptionsClient.RequestOptions,
  ): HttpResponsePromise<Record<string, string>> {
    return HttpResponsePromise.fromPromise(this.__change(workspaceId, request, requestOptions));
  }
  private async __change(
    workspaceId: string,
    request: ElevenLabs.reception.ChangeResellerTierRequest,
    requestOptions?: SubscriptionsClient.RequestOptions,
  ): Promise<WithRawResponse<Record<string, string>>> {
    const resolvedConfig = this.getResolvedConfig(this.changeConfig, requestOptions);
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
      .setPath('/v1/reception/reseller/workspaces/{workspace_id}/subscription')
      .setRequestSchema(changeResellerTierRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), core.serialization.string()),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'workspace_id',
        value: workspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Record<string, string>>(_request);
  }

  /**
   * End a reseller-attributed workspace's subscription at the end of the current billing period
   * @param {string} workspaceId - ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.
   * @param {SubscriptionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, string>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.subscriptions.unassign("3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93")
   */
  unassign(
    workspaceId: string,
    requestOptions?: SubscriptionsClient.RequestOptions,
  ): HttpResponsePromise<Record<string, string>> {
    return HttpResponsePromise.fromPromise(this.__unassign(workspaceId, requestOptions));
  }
  private async __unassign(
    workspaceId: string,
    requestOptions?: SubscriptionsClient.RequestOptions,
  ): Promise<WithRawResponse<Record<string, string>>> {
    const resolvedConfig = this.getResolvedConfig(this.unassignConfig, requestOptions);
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
      .setMethod('DELETE')
      .setPath('/v1/reception/reseller/workspaces/{workspace_id}/subscription')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), core.serialization.string()),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'workspace_id',
        value: workspaceId,
      })
      .build();
    return this.client.callWithRawResponse<Record<string, string>>(_request);
  }

  /**
   * Undo a pending unassignment so the subscription renews normally
   * @param {string} workspaceId - ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.
   * @param {SubscriptionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, string>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.subscriptions.restore("3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93")
   */
  restore(
    workspaceId: string,
    requestOptions?: SubscriptionsClient.RequestOptions,
  ): HttpResponsePromise<Record<string, string>> {
    return HttpResponsePromise.fromPromise(this.__restore(workspaceId, requestOptions));
  }
  private async __restore(
    workspaceId: string,
    requestOptions?: SubscriptionsClient.RequestOptions,
  ): Promise<WithRawResponse<Record<string, string>>> {
    const resolvedConfig = this.getResolvedConfig(this.restoreConfig, requestOptions);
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
      .setPath('/v1/reception/reseller/workspaces/{workspace_id}/subscription/restore')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), core.serialization.string()),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'workspace_id',
        value: workspaceId,
      })
      .build();
    return this.client.callWithRawResponse<Record<string, string>>(_request);
  }

  /**
   * Drop a scheduled downgrade, leaving the workspace on its current tier
   * @param {string} workspaceId - ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.
   * @param {SubscriptionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, string>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.subscriptions.cancelPendingDowngrade("3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93")
   */
  cancelPendingDowngrade(
    workspaceId: string,
    requestOptions?: SubscriptionsClient.RequestOptions,
  ): HttpResponsePromise<Record<string, string>> {
    return HttpResponsePromise.fromPromise(
      this.__cancelPendingDowngrade(workspaceId, requestOptions),
    );
  }
  private async __cancelPendingDowngrade(
    workspaceId: string,
    requestOptions?: SubscriptionsClient.RequestOptions,
  ): Promise<WithRawResponse<Record<string, string>>> {
    const resolvedConfig = this.getResolvedConfig(
      this.cancelPendingDowngradeConfig,
      requestOptions,
    );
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
      .setPath('/v1/reception/reseller/workspaces/{workspace_id}/subscription/cancel-downgrade')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), core.serialization.string()),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'workspace_id',
        value: workspaceId,
      })
      .build();
    return this.client.callWithRawResponse<Record<string, string>>(_request);
  }
}
