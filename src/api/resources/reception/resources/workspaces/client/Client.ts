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
  ResellerWorkspacesResponse,
  resellerWorkspacesResponse,
} from '../../../../../types/ResellerWorkspacesResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListWorkspacesRequest } from './requests';
import {
  ReceptionProvisionResellerWorkspaceRequest,
  receptionProvisionResellerWorkspaceRequestRequest,
} from '../types/ReceptionProvisionResellerWorkspaceRequest';
import {
  ProvisionResellerWorkspaceResponse,
  provisionResellerWorkspaceResponse,
} from '../../../../../types/ProvisionResellerWorkspaceResponse';
import {
  UpdateResellerWorkspaceRequest,
  updateResellerWorkspaceRequestRequest,
} from '../types/UpdateResellerWorkspaceRequest';
import {
  ResellerWorkspaceSummary,
  resellerWorkspaceSummary,
} from '../../../../../types/ResellerWorkspaceSummary';
import {
  ResellerWorkspaceSoftDeleteResponse,
  resellerWorkspaceSoftDeleteResponse,
} from '../../../../../types/ResellerWorkspaceSoftDeleteResponse';
import {
  ResellerWorkspaceOnboardingResponse,
  resellerWorkspaceOnboardingResponse,
} from '../../../../../types/ResellerWorkspaceOnboardingResponse';
import { UsageClient } from '../resources/usage/client/Client';
import { BillingPeriodsClient } from '../resources/billingPeriods/client/Client';
import { TeamClient } from '../resources/team/client/Client';

export declare namespace WorkspacesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Workspaces operations.
 * Provides methods to interact with Workspaces-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class WorkspacesClient extends BaseService {
  protected _usage: UsageClient | undefined;
  protected _billingPeriods: BillingPeriodsClient | undefined;
  protected _team: TeamClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get usage(): UsageClient {
    return (this._usage ??= new UsageClient(this._options));
  }

  public get billingPeriods(): BillingPeriodsClient {
    return (this._billingPeriods ??= new BillingPeriodsClient(this._options));
  }

  public get team(): TeamClient {
    return (this._team ??= new TeamClient(this._options));
  }

  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected completeOnboardingConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for create.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateConfig(config: Partial<BaseClientOptions>): this {
    this.createConfig = config;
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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for completeOnboarding.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCompleteOnboardingConfig(config: Partial<BaseClientOptions>): this {
    this.completeOnboardingConfig = config;
    return this;
  }

  /**
   * List workspaces attributed to the caller's reseller, with cursor-based pagination
   * @param {ElevenLabs.reception.ListWorkspacesRequest} request
   * @param {WorkspacesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ResellerWorkspacesResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.workspaces.list()
   */
  list(
    request: ElevenLabs.reception.ListWorkspacesRequest = {},
    requestOptions?: WorkspacesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ResellerWorkspacesResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.reception.ListWorkspacesRequest = {},
    requestOptions?: WorkspacesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ResellerWorkspacesResponse>> {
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
      .setPath('/v1/reception/reseller/workspaces')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: resellerWorkspacesResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'sort',
        value: request.sort,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ResellerWorkspacesResponse>(_request);
  }

  /**
   * Create a workspace for one of your customers, optionally with a tier, a phone number and team invites.
   * @param {ElevenLabs.reception.ReceptionProvisionResellerWorkspaceRequest} request
   * @param {WorkspacesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ProvisionResellerWorkspaceResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.workspaces.create({
   *         businessName: "businessName"
   *     })
   */
  create(
    request: ElevenLabs.reception.ReceptionProvisionResellerWorkspaceRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ProvisionResellerWorkspaceResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.reception.ReceptionProvisionResellerWorkspaceRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ProvisionResellerWorkspaceResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.createConfig, requestOptions);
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
      .setPath('/v1/reception/reseller/workspaces')
      .setRequestSchema(receptionProvisionResellerWorkspaceRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: provisionResellerWorkspaceResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ProvisionResellerWorkspaceResponse>(_request);
  }

  /**
   * Update a customer workspace. Only the fields sent are changed.
   * @param {string} workspaceId - ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.
   * @param {ElevenLabs.reception.UpdateResellerWorkspaceRequest} request
   * @param {WorkspacesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ResellerWorkspaceSummary>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.workspaces.update("3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93", {})
   */
  update(
    workspaceId: string,
    request: ElevenLabs.reception.UpdateResellerWorkspaceRequest = {},
    requestOptions?: WorkspacesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ResellerWorkspaceSummary> {
    return HttpResponsePromise.fromPromise(this.__update(workspaceId, request, requestOptions));
  }
  private async __update(
    workspaceId: string,
    request: ElevenLabs.reception.UpdateResellerWorkspaceRequest = {},
    requestOptions?: WorkspacesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ResellerWorkspaceSummary>> {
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
      .setPath('/v1/reception/reseller/workspaces/{workspace_id}')
      .setRequestSchema(updateResellerWorkspaceRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: resellerWorkspaceSummary,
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
    return this.client.callWithRawResponse<ElevenLabs.ResellerWorkspaceSummary>(_request);
  }

  /**
   * Delete the workspace's Reception data, unassign its phone numbers, remove it from the reseller's workspace list, and block its members from Reception. Keeps its workspace identity records. Standard billing requires the workspace's subscription to end first.
   * @param {string} workspaceId - ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.
   * @param {WorkspacesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ResellerWorkspaceSoftDeleteResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.workspaces.delete("3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93")
   */
  delete(
    workspaceId: string,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ResellerWorkspaceSoftDeleteResponse> {
    return HttpResponsePromise.fromPromise(this.__delete(workspaceId, requestOptions));
  }
  private async __delete(
    workspaceId: string,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ResellerWorkspaceSoftDeleteResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.deleteConfig, requestOptions);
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
      .setPath('/v1/reception/reseller/workspaces/{workspace_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: resellerWorkspaceSoftDeleteResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'workspace_id',
        value: workspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ResellerWorkspaceSoftDeleteResponse>(
      _request,
    );
  }

  /**
   * Finish setting up the workspace: create its receptionist and assistant from the business profile, reusing a receptionist from a setup already started, and connect your phone number, if you supply one. Safe to retry.
   * @param {string} workspaceId - ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.
   * @param {WorkspacesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ResellerWorkspaceOnboardingResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.workspaces.completeOnboarding("3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93")
   */
  completeOnboarding(
    workspaceId: string,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ResellerWorkspaceOnboardingResponse> {
    return HttpResponsePromise.fromPromise(this.__completeOnboarding(workspaceId, requestOptions));
  }
  private async __completeOnboarding(
    workspaceId: string,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ResellerWorkspaceOnboardingResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.completeOnboardingConfig, requestOptions);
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
      .setPath('/v1/reception/reseller/workspaces/{workspace_id}/complete-onboarding')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: resellerWorkspaceOnboardingResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'workspace_id',
        value: workspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ResellerWorkspaceOnboardingResponse>(
      _request,
    );
  }
}
