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
  ReceptionStaffResource,
  receptionStaffResource,
} from '../../../../../types/ReceptionStaffResource';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  DeleteStaffRequest,
  GetStaffRequest,
  ListStaffRequest,
  ReceptionCreateStaffRequest,
  ReceptionUpdateStaffRequestPatch,
} from './requests';
import { receptionCreateStaffRequestRequest } from '../types/ReceptionCreateStaffRequest';
import { receptionUpdateStaffRequestPatchRequest } from '../types/ReceptionUpdateStaffRequestPatch';

export declare namespace StaffClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Staff operations.
 * Provides methods to interact with Staff-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class StaffClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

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
   * Get all staff for the current workspace
   * @param {ElevenLabs.reception.ListStaffRequest} request
   * @param {StaffClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionStaffResource[]>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.staff.list({
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  list(
    request: ElevenLabs.reception.ListStaffRequest,
    requestOptions?: StaffClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionStaffResource[]> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.reception.ListStaffRequest,
    requestOptions?: StaffClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionStaffResource[]>> {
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
      .setPath('/v1/reception/staff')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.list(receptionStaffResource),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionStaffResource[]>(_request);
  }

  /**
   * Create a new staff member
   * @param {ElevenLabs.reception.ReceptionCreateStaffRequest} request
   * @param {StaffClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionStaffResource>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.staff.create({
   *         xiWorkspaceId: "xiWorkspaceId",
   *         name: "name"
   *     })
   */
  create(
    request: ElevenLabs.reception.ReceptionCreateStaffRequest,
    requestOptions?: StaffClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionStaffResource> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.reception.ReceptionCreateStaffRequest,
    requestOptions?: StaffClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionStaffResource>> {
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
      .setPath('/v1/reception/staff')
      .setRequestSchema(receptionCreateStaffRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionStaffResource,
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
        groups: request.groups,
        ungroupedRank: request.ungroupedRank,
        name: request.name,
        description: request.description,
        isActive: request.isActive,
        email: request.email,
        phone: request.phone,
        smsNotificationsOptedIn: request.smsNotificationsOptedIn,
        photoUrl: request.photoUrl,
        locationId: request.locationId,
        workingHours: request.workingHours,
        displayOnBookingPage: request.displayOnBookingPage,
        customerFacingName: request.customerFacingName,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionStaffResource>(_request);
  }

  /**
   * Get a specific staff member by ID
   * @param {string} staffId - ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.
   * @param {ElevenLabs.reception.GetStaffRequest} request
   * @param {StaffClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionStaffResource>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.staff.get("staff_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  get(
    staffId: string,
    request: ElevenLabs.reception.GetStaffRequest,
    requestOptions?: StaffClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionStaffResource> {
    return HttpResponsePromise.fromPromise(this.__get(staffId, request, requestOptions));
  }
  private async __get(
    staffId: string,
    request: ElevenLabs.reception.GetStaffRequest,
    requestOptions?: StaffClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionStaffResource>> {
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
      .setPath('/v1/reception/staff/{staff_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionStaffResource,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'staff_id',
        value: staffId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionStaffResource>(_request);
  }

  /**
   * Update an existing staff member. Only the fields sent are changed.
   * @param {string} staffId - ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.
   * @param {ElevenLabs.reception.ReceptionUpdateStaffRequestPatch} request
   * @param {StaffClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionStaffResource>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.staff.update("staff_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  update(
    staffId: string,
    request: ElevenLabs.reception.ReceptionUpdateStaffRequestPatch,
    requestOptions?: StaffClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionStaffResource> {
    return HttpResponsePromise.fromPromise(this.__update(staffId, request, requestOptions));
  }
  private async __update(
    staffId: string,
    request: ElevenLabs.reception.ReceptionUpdateStaffRequestPatch,
    requestOptions?: StaffClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionStaffResource>> {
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
      .setPath('/v1/reception/staff/{staff_id}')
      .setRequestSchema(receptionUpdateStaffRequestPatchRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionStaffResource,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'staff_id',
        value: staffId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        groups: request.groups,
        ungroupedRank: request.ungroupedRank,
        name: request.name,
        description: request.description,
        isActive: request.isActive,
        email: request.email,
        phone: request.phone,
        smsNotificationsOptedIn: request.smsNotificationsOptedIn,
        photoUrl: request.photoUrl,
        locationId: request.locationId,
        workingHours: request.workingHours,
        displayOnBookingPage: request.displayOnBookingPage,
        customerFacingName: request.customerFacingName,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionStaffResource>(_request);
  }

  /**
   * Delete a staff member
   * @param {string} staffId - ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.
   * @param {ElevenLabs.reception.DeleteStaffRequest} request
   * @param {StaffClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, string>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.staff.delete("staff_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  delete(
    staffId: string,
    request: ElevenLabs.reception.DeleteStaffRequest,
    requestOptions?: StaffClient.RequestOptions,
  ): HttpResponsePromise<Record<string, string>> {
    return HttpResponsePromise.fromPromise(this.__delete(staffId, request, requestOptions));
  }
  private async __delete(
    staffId: string,
    request: ElevenLabs.reception.DeleteStaffRequest,
    requestOptions?: StaffClient.RequestOptions,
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
      .setPath('/v1/reception/staff/{staff_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), core.serialization.string()),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'staff_id',
        value: staffId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<Record<string, string>>(_request);
  }
}
