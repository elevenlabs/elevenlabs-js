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
  HolidayResponseModel,
  holidayResponseModel,
} from '../../../../../types/HolidayResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  DeleteHolidaysRequest,
  GetHolidaysRequest,
  ListHolidaysRequest,
  ReceptionCreateHolidayRequest,
  ReceptionUpdateHolidayRequestPatch,
} from './requests';
import { receptionCreateHolidayRequestRequest } from '../types/ReceptionCreateHolidayRequest';
import { receptionUpdateHolidayRequestPatchRequest } from '../types/ReceptionUpdateHolidayRequestPatch';

export declare namespace HolidaysClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Holidays operations.
 * Provides methods to interact with Holidays-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class HolidaysClient extends BaseService {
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
   * Get all holidays/time-off entries for the current workspace with optional filters
   * @param {ElevenLabs.reception.ListHolidaysRequest} request
   * @param {HolidaysClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.HolidayResponseModel[]>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.holidays.list({
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  list(
    request: ElevenLabs.reception.ListHolidaysRequest,
    requestOptions?: HolidaysClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.HolidayResponseModel[]> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.reception.ListHolidaysRequest,
    requestOptions?: HolidaysClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.HolidayResponseModel[]>> {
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
      .setPath('/v1/reception/holidays')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.list(holidayResponseModel),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'start_unix',
        value: request.startUnix,
      })
      .addQueryParam({
        key: 'end_unix',
        value: request.endUnix,
      })
      .addQueryParam({
        key: 'time_off_type',
        value: request.timeOffType,
      })
      .addQueryParam({
        key: 'resource_id',
        value: request.resourceId,
      })
      .addQueryParam({
        key: 'location_id',
        value: request.locationId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.HolidayResponseModel[]>(_request);
  }

  /**
   * Create a new holiday
   * @param {ElevenLabs.reception.ReceptionCreateHolidayRequest} request
   * @param {HolidaysClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.HolidayResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.holidays.create({
   *         xiWorkspaceId: "xiWorkspaceId",
   *         name: "Christmas Eve",
   *         startDate: {
   *             year: 2026,
   *             month: 12,
   *             day: 25
   *         },
   *         endDate: {
   *             year: 2026,
   *             month: 12,
   *             day: 25
   *         },
   *         timeOffType: "staff"
   *     })
   */
  create(
    request: ElevenLabs.reception.ReceptionCreateHolidayRequest,
    requestOptions?: HolidaysClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.HolidayResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.reception.ReceptionCreateHolidayRequest,
    requestOptions?: HolidaysClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.HolidayResponseModel>> {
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
      .setPath('/v1/reception/holidays')
      .setRequestSchema(receptionCreateHolidayRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: holidayResponseModel,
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
        startDate: request.startDate,
        endDate: request.endDate,
        holidayType: request.holidayType,
        overrideHours: request.overrideHours,
        timeOffType: request.timeOffType,
        resourceId: request.resourceId,
        locationId: request.locationId,
        reason: request.reason,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.HolidayResponseModel>(_request);
  }

  /**
   * Get a specific holiday by ID
   * @param {string} holidayId - ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.
   * @param {ElevenLabs.reception.GetHolidaysRequest} request
   * @param {HolidaysClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.HolidayResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.holidays.get("holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  get(
    holidayId: string,
    request: ElevenLabs.reception.GetHolidaysRequest,
    requestOptions?: HolidaysClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.HolidayResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(holidayId, request, requestOptions));
  }
  private async __get(
    holidayId: string,
    request: ElevenLabs.reception.GetHolidaysRequest,
    requestOptions?: HolidaysClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.HolidayResponseModel>> {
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
      .setPath('/v1/reception/holidays/{holiday_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: holidayResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'holiday_id',
        value: holidayId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.HolidayResponseModel>(_request);
  }

  /**
   * Update an existing holiday. Only the fields sent are changed.
   * @param {string} holidayId - ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.
   * @param {ElevenLabs.reception.ReceptionUpdateHolidayRequestPatch} request
   * @param {HolidaysClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.HolidayResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.holidays.update("holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  update(
    holidayId: string,
    request: ElevenLabs.reception.ReceptionUpdateHolidayRequestPatch,
    requestOptions?: HolidaysClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.HolidayResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(holidayId, request, requestOptions));
  }
  private async __update(
    holidayId: string,
    request: ElevenLabs.reception.ReceptionUpdateHolidayRequestPatch,
    requestOptions?: HolidaysClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.HolidayResponseModel>> {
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
      .setPath('/v1/reception/holidays/{holiday_id}')
      .setRequestSchema(receptionUpdateHolidayRequestPatchRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: holidayResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'holiday_id',
        value: holidayId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        name: request.name,
        startDate: request.startDate,
        endDate: request.endDate,
        holidayType: request.holidayType,
        overrideHours: request.overrideHours,
        timeOffType: request.timeOffType,
        resourceId: request.resourceId,
        locationId: request.locationId,
        reason: request.reason,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.HolidayResponseModel>(_request);
  }

  /**
   * Delete a holiday
   * @param {string} holidayId - ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.
   * @param {ElevenLabs.reception.DeleteHolidaysRequest} request
   * @param {HolidaysClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, string>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.holidays.delete("holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  delete(
    holidayId: string,
    request: ElevenLabs.reception.DeleteHolidaysRequest,
    requestOptions?: HolidaysClient.RequestOptions,
  ): HttpResponsePromise<Record<string, string>> {
    return HttpResponsePromise.fromPromise(this.__delete(holidayId, request, requestOptions));
  }
  private async __delete(
    holidayId: string,
    request: ElevenLabs.reception.DeleteHolidaysRequest,
    requestOptions?: HolidaysClient.RequestOptions,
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
      .setPath('/v1/reception/holidays/{holiday_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), core.serialization.string()),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'holiday_id',
        value: holidayId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<Record<string, string>>(_request);
  }
}
