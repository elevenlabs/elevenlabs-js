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
import { ReceptionService, receptionService } from '../../../../../types/ReceptionService';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  DeleteServicesRequest,
  GetServicesRequest,
  ListServicesRequest,
  ReceptionConfirmServiceUpdateRequest,
  ReceptionCreateServiceRequest,
  ReceptionUpdateServiceRequestPatch,
} from './requests';
import { receptionCreateServiceRequestRequest } from '../types/ReceptionCreateServiceRequest';
import { receptionUpdateServiceRequestPatchRequest } from '../types/ReceptionUpdateServiceRequestPatch';
import {
  ReceptionServiceUpdateResponse,
  receptionServiceUpdateResponse,
} from '../../../../../types/ReceptionServiceUpdateResponse';
import { receptionConfirmServiceUpdateRequestRequest } from '../types/ReceptionConfirmServiceUpdateRequest';

export declare namespace ServicesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Services operations.
 * Provides methods to interact with Services-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ServicesClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected confirmUpdateConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for confirmUpdate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConfirmUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.confirmUpdateConfig = config;
    return this;
  }

  /**
   * Get all services for the current workspace with optional filters
   * @param {ElevenLabs.reception.ListServicesRequest} request
   * @param {ServicesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionService[]>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.services.list({
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  list(
    request: ElevenLabs.reception.ListServicesRequest,
    requestOptions?: ServicesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionService[]> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.reception.ListServicesRequest,
    requestOptions?: ServicesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionService[]>> {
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
      .setPath('/v1/reception/services')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.list(receptionService),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'staff_id',
        value: request.staffId,
      })
      .addQueryParam({
        key: 'asset_id',
        value: request.assetId,
      })
      .addQueryParam({
        key: 'is_active',
        value: request.isActive,
      })
      .addQueryParam({
        key: 'kind',
        value: request.kind,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionService[]>(_request);
  }

  /**
   * Create a new service
   * @param {ElevenLabs.reception.ReceptionCreateServiceRequest} request
   * @param {ServicesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionService>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.services.create({
   *         xiWorkspaceId: "xiWorkspaceId",
   *         name: "name"
   *     })
   */
  create(
    request: ElevenLabs.reception.ReceptionCreateServiceRequest,
    requestOptions?: ServicesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionService> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.reception.ReceptionCreateServiceRequest,
    requestOptions?: ServicesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionService>> {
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
      .setPath('/v1/reception/services')
      .setRequestSchema(receptionCreateServiceRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionService,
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
        pricingMode: request.pricingMode,
        intakeQuestions: request.intakeQuestions,
        groups: request.groups,
        ungroupedRank: request.ungroupedRank,
        name: request.name,
        description: request.description,
        variants: request.variants,
        kind: request.kind,
        bufferMinutes: request.bufferMinutes,
        serviceLocation: request.serviceLocation,
        addOns: request.addOns,
        maxParticipants: request.maxParticipants,
        capacity: request.capacity,
        isActive: request.isActive,
        anyStaffMember: request.anyStaffMember,
        staffIds: request.staffIds,
        assetIds: request.assetIds,
        advanceBookingMinutes: request.advanceBookingMinutes,
        locationIds: request.locationIds,
        displayOnBookingPage: request.displayOnBookingPage,
        travelMinutes: request.travelMinutes,
        travelBefore: request.travelBefore,
        travelAfter: request.travelAfter,
        promotions: request.promotions,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionService>(_request);
  }

  /**
   * Get a specific service by ID
   * @param {string} serviceId - ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.
   * @param {ElevenLabs.reception.GetServicesRequest} request
   * @param {ServicesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionService>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.services.get("service_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  get(
    serviceId: string,
    request: ElevenLabs.reception.GetServicesRequest,
    requestOptions?: ServicesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionService> {
    return HttpResponsePromise.fromPromise(this.__get(serviceId, request, requestOptions));
  }
  private async __get(
    serviceId: string,
    request: ElevenLabs.reception.GetServicesRequest,
    requestOptions?: ServicesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionService>> {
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
      .setPath('/v1/reception/services/{service_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionService,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'service_id',
        value: serviceId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionService>(_request);
  }

  /**
   * Update an existing service. Only the fields sent are changed.
   * @param {string} serviceId - ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.
   * @param {ElevenLabs.reception.ReceptionUpdateServiceRequestPatch} request
   * @param {ServicesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionServiceUpdateResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.services.update("service_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  update(
    serviceId: string,
    request: ElevenLabs.reception.ReceptionUpdateServiceRequestPatch,
    requestOptions?: ServicesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionServiceUpdateResponse> {
    return HttpResponsePromise.fromPromise(this.__update(serviceId, request, requestOptions));
  }
  private async __update(
    serviceId: string,
    request: ElevenLabs.reception.ReceptionUpdateServiceRequestPatch,
    requestOptions?: ServicesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionServiceUpdateResponse>> {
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
      .setPath('/v1/reception/services/{service_id}')
      .setRequestSchema(receptionUpdateServiceRequestPatchRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionServiceUpdateResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'service_id',
        value: serviceId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        pricingMode: request.pricingMode,
        intakeQuestions: request.intakeQuestions,
        groups: request.groups,
        ungroupedRank: request.ungroupedRank,
        name: request.name,
        description: request.description,
        variants: request.variants,
        kind: request.kind,
        bufferMinutes: request.bufferMinutes,
        serviceLocation: request.serviceLocation,
        addOns: request.addOns,
        maxParticipants: request.maxParticipants,
        capacity: request.capacity,
        isActive: request.isActive,
        anyStaffMember: request.anyStaffMember,
        staffIds: request.staffIds,
        assetIds: request.assetIds,
        advanceBookingMinutes: request.advanceBookingMinutes,
        locationIds: request.locationIds,
        displayOnBookingPage: request.displayOnBookingPage,
        travelMinutes: request.travelMinutes,
        travelBefore: request.travelBefore,
        travelAfter: request.travelAfter,
        promotions: request.promotions,
        durationMinutes: request.durationMinutes,
        price: request.price,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionServiceUpdateResponse>(_request);
  }

  /**
   * Delete a service
   * @param {string} serviceId - ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.
   * @param {ElevenLabs.reception.DeleteServicesRequest} request
   * @param {ServicesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, string>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.services.delete("service_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  delete(
    serviceId: string,
    request: ElevenLabs.reception.DeleteServicesRequest,
    requestOptions?: ServicesClient.RequestOptions,
  ): HttpResponsePromise<Record<string, string>> {
    return HttpResponsePromise.fromPromise(this.__delete(serviceId, request, requestOptions));
  }
  private async __delete(
    serviceId: string,
    request: ElevenLabs.reception.DeleteServicesRequest,
    requestOptions?: ServicesClient.RequestOptions,
  ): Promise<WithRawResponse<Record<string, string>>> {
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
      .setPath('/v1/reception/services/{service_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), core.serialization.string()),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'service_id',
        value: serviceId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<Record<string, string>>(_request);
  }

  /**
   * Save a service update that changes the price of existing bookings. Optionally reprice future bookings.
   * @param {string} serviceId - ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.
   * @param {ElevenLabs.reception.ReceptionConfirmServiceUpdateRequest} request
   * @param {ServicesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionServiceUpdateResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.services.confirmUpdate("service_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  confirmUpdate(
    serviceId: string,
    request: ElevenLabs.reception.ReceptionConfirmServiceUpdateRequest,
    requestOptions?: ServicesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionServiceUpdateResponse> {
    return HttpResponsePromise.fromPromise(
      this.__confirmUpdate(serviceId, request, requestOptions),
    );
  }
  private async __confirmUpdate(
    serviceId: string,
    request: ElevenLabs.reception.ReceptionConfirmServiceUpdateRequest,
    requestOptions?: ServicesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionServiceUpdateResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.confirmUpdateConfig, requestOptions);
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
      .setPath('/v1/reception/services/{service_id}/confirm-update')
      .setRequestSchema(receptionConfirmServiceUpdateRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionServiceUpdateResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'service_id',
        value: serviceId,
      })
      .addQueryParam({
        key: 'reprice',
        value: request.reprice,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        pricingMode: request.pricingMode,
        intakeQuestions: request.intakeQuestions,
        groups: request.groups,
        ungroupedRank: request.ungroupedRank,
        name: request.name,
        description: request.description,
        variants: request.variants,
        kind: request.kind,
        bufferMinutes: request.bufferMinutes,
        serviceLocation: request.serviceLocation,
        addOns: request.addOns,
        maxParticipants: request.maxParticipants,
        capacity: request.capacity,
        isActive: request.isActive,
        anyStaffMember: request.anyStaffMember,
        staffIds: request.staffIds,
        assetIds: request.assetIds,
        advanceBookingMinutes: request.advanceBookingMinutes,
        locationIds: request.locationIds,
        displayOnBookingPage: request.displayOnBookingPage,
        travelMinutes: request.travelMinutes,
        travelBefore: request.travelBefore,
        travelAfter: request.travelAfter,
        promotions: request.promotions,
        durationMinutes: request.durationMinutes,
        price: request.price,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionServiceUpdateResponse>(_request);
  }
}
