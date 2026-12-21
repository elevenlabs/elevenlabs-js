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
  ReceptionLocationResponse,
  receptionLocationResponse,
} from '../../../../../types/ReceptionLocationResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  DeleteLocationsRequest,
  GetLocationsRequest,
  ListLocationsRequest,
  ReceptionLocationRequest,
  ReceptionLocationRequestPatch,
} from './requests';
import { receptionLocationRequestRequest } from '../types/ReceptionLocationRequest';
import { receptionLocationRequestPatchRequest } from '../types/ReceptionLocationRequestPatch';

export declare namespace LocationsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Locations operations.
 * Provides methods to interact with Locations-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class LocationsClient extends BaseService {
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
   * List all business locations.
   * @param {ElevenLabs.reception.ListLocationsRequest} request
   * @param {LocationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionLocationResponse[]>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.locations.list({
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  list(
    request: ElevenLabs.reception.ListLocationsRequest,
    requestOptions?: LocationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionLocationResponse[]> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.reception.ListLocationsRequest,
    requestOptions?: LocationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionLocationResponse[]>> {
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
      .setPath('/v1/reception/locations')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.list(receptionLocationResponse),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionLocationResponse[]>(_request);
  }

  /**
   * Add a new business location.
   * @param {ElevenLabs.reception.ReceptionLocationRequest} request
   * @param {LocationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionLocationResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.locations.create({
   *         xiWorkspaceId: "xiWorkspaceId",
   *         name: "name"
   *     })
   */
  create(
    request: ElevenLabs.reception.ReceptionLocationRequest,
    requestOptions?: LocationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionLocationResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.reception.ReceptionLocationRequest,
    requestOptions?: LocationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionLocationResponse>> {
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
      .setPath('/v1/reception/locations')
      .setRequestSchema(receptionLocationRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionLocationResponse,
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
        name: request.name,
        address: request.address,
        notes: request.notes,
        operatingHours: request.operatingHours,
        customerFacingName: request.customerFacingName,
        maxConcurrentAppointments: request.maxConcurrentAppointments,
        isActive: request.isActive,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionLocationResponse>(_request);
  }

  /**
   * Get a single location by ID.
   * @param {string} locationId - ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.
   * @param {ElevenLabs.reception.GetLocationsRequest} request
   * @param {LocationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionLocationResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.locations.get("location_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  get(
    locationId: string,
    request: ElevenLabs.reception.GetLocationsRequest,
    requestOptions?: LocationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionLocationResponse> {
    return HttpResponsePromise.fromPromise(this.__get(locationId, request, requestOptions));
  }
  private async __get(
    locationId: string,
    request: ElevenLabs.reception.GetLocationsRequest,
    requestOptions?: LocationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionLocationResponse>> {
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
      .setPath('/v1/reception/locations/{location_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionLocationResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'location_id',
        value: locationId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionLocationResponse>(_request);
  }

  /**
   * Update an existing location. Only the fields sent are changed.
   * @param {string} locationId - ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.
   * @param {ElevenLabs.reception.ReceptionLocationRequestPatch} request
   * @param {LocationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionLocationResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.locations.update("location_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  update(
    locationId: string,
    request: ElevenLabs.reception.ReceptionLocationRequestPatch,
    requestOptions?: LocationsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionLocationResponse> {
    return HttpResponsePromise.fromPromise(this.__update(locationId, request, requestOptions));
  }
  private async __update(
    locationId: string,
    request: ElevenLabs.reception.ReceptionLocationRequestPatch,
    requestOptions?: LocationsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionLocationResponse>> {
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
      .setPath('/v1/reception/locations/{location_id}')
      .setRequestSchema(receptionLocationRequestPatchRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionLocationResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'location_id',
        value: locationId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        name: request.name,
        address: request.address,
        notes: request.notes,
        operatingHours: request.operatingHours,
        customerFacingName: request.customerFacingName,
        maxConcurrentAppointments: request.maxConcurrentAppointments,
        isActive: request.isActive,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionLocationResponse>(_request);
  }

  /**
   * Delete a location.
   * @param {string} locationId - ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.
   * @param {ElevenLabs.reception.DeleteLocationsRequest} request
   * @param {LocationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, string>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.locations.delete("location_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  delete(
    locationId: string,
    request: ElevenLabs.reception.DeleteLocationsRequest,
    requestOptions?: LocationsClient.RequestOptions,
  ): HttpResponsePromise<Record<string, string>> {
    return HttpResponsePromise.fromPromise(this.__delete(locationId, request, requestOptions));
  }
  private async __delete(
    locationId: string,
    request: ElevenLabs.reception.DeleteLocationsRequest,
    requestOptions?: LocationsClient.RequestOptions,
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
      .setPath('/v1/reception/locations/{location_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), core.serialization.string()),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'location_id',
        value: locationId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<Record<string, string>>(_request);
  }
}
