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
  ReceptionPhoneAssignment,
  receptionPhoneAssignment,
} from '../../../../../types/ReceptionPhoneAssignment';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  CreatePhoneAssignmentRequest,
  DeletePhoneNumbersRequest,
  ListPhoneNumbersRequest,
  ReassignPhoneRequest,
} from './requests';
import { createPhoneAssignmentRequestRequest } from '../types/CreatePhoneAssignmentRequest';
import { reassignPhoneRequestRequest } from '../types/ReassignPhoneRequest';

export declare namespace PhoneNumbersClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for PhoneNumbers operations.
 * Provides methods to interact with PhoneNumbers-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class PhoneNumbersClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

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
   * List the workspace's phone numbers and the receptionist each one rings. A number with no `customer_facing_agent_id` is held by the workspace but not attached to a receptionist yet.
   * @param {ElevenLabs.reception.ListPhoneNumbersRequest} request
   * @param {PhoneNumbersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionPhoneAssignment[]>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.phoneNumbers.list({
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  list(
    request: ElevenLabs.reception.ListPhoneNumbersRequest,
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionPhoneAssignment[]> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.reception.ListPhoneNumbersRequest,
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionPhoneAssignment[]>> {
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
      .setPath('/v1/reception/phone-numbers/assignments')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.list(receptionPhoneAssignment),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionPhoneAssignment[]>(_request);
  }

  /**
   * Give a receptionist a phone number. A number the workspace already holds but has not attached is used first. Otherwise, in the US and Canada, a number with one of the requested `area_codes` is taken from the pool or bought, falling back to any number in the business's country. In countries that require paperwork, the number is issued right away but takes public calls only once the workspace's own registration is approved (see `accepts_public_calls`). Counts toward the plan's phone number limit, and free plans can take only a few new numbers a day. Returns 404 when no number is available and 403 `telephony_managed_by_reseller` when the reseller supplies the workspace's numbers from its own Twilio account or SIP trunk and none is free.
   * @param {ElevenLabs.reception.CreatePhoneAssignmentRequest} request
   * @param {PhoneNumbersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionPhoneAssignment>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.phoneNumbers.create({
   *         xiWorkspaceId: "xiWorkspaceId",
   *         customerFacingAgentId: "agent_4801jx8k3m5n7p9q2r4s6t8v0w2y"
   *     })
   */
  create(
    request: ElevenLabs.reception.CreatePhoneAssignmentRequest,
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionPhoneAssignment> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.reception.CreatePhoneAssignmentRequest,
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionPhoneAssignment>> {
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
      .setPath('/v1/reception/phone-numbers/assignments')
      .setRequestSchema(createPhoneAssignmentRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionPhoneAssignment,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        customerFacingAgentId: request.customerFacingAgentId,
        areaCodes: request.areaCodes,
        numberType: request.numberType,
        idempotencyKey: request.idempotencyKey,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionPhoneAssignment>(_request);
  }

  /**
   * Move a phone number to a different receptionist in the same workspace, which answers its calls from then on. Returns 409 `phone_number_not_attached` for a number no receptionist answers yet (attach it with `POST /v1/reception/phone-numbers/assignments`).
   * @param {string} phoneAssignmentId - ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.
   * @param {ElevenLabs.reception.ReassignPhoneRequest} request
   * @param {PhoneNumbersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionPhoneAssignment>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.phoneNumbers.update("phone_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId",
   *         customerFacingAgentId: "agent_4801jx8k3m5n7p9q2r4s6t8v0w2y"
   *     })
   */
  update(
    phoneAssignmentId: string,
    request: ElevenLabs.reception.ReassignPhoneRequest,
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionPhoneAssignment> {
    return HttpResponsePromise.fromPromise(
      this.__update(phoneAssignmentId, request, requestOptions),
    );
  }
  private async __update(
    phoneAssignmentId: string,
    request: ElevenLabs.reception.ReassignPhoneRequest,
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionPhoneAssignment>> {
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
      .setPath('/v1/reception/phone-numbers/assignments/{phone_assignment_id}')
      .setRequestSchema(reassignPhoneRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionPhoneAssignment,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'phone_assignment_id',
        value: phoneAssignmentId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ customerFacingAgentId: request.customerFacingAgentId })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionPhoneAssignment>(_request);
  }

  /**
   * Remove a phone number from the workspace. A pool number goes back to the pool it came from. A number the business brought from its own Twilio account, or one issued in a country that requires paperwork, is released at Twilio and cannot be recovered. Returns 403 `telephony_managed_by_reseller` when the reseller supplies the workspace's numbers from its own Twilio account or SIP trunk.
   * @param {string} phoneAssignmentId - ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.
   * @param {ElevenLabs.reception.DeletePhoneNumbersRequest} request
   * @param {PhoneNumbersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.phoneNumbers.delete("phone_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  delete(
    phoneAssignmentId: string,
    request: ElevenLabs.reception.DeletePhoneNumbersRequest,
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(
      this.__delete(phoneAssignmentId, request, requestOptions),
    );
  }
  private async __delete(
    phoneAssignmentId: string,
    request: ElevenLabs.reception.DeletePhoneNumbersRequest,
    requestOptions?: PhoneNumbersClient.RequestOptions,
  ): Promise<WithRawResponse<void>> {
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
      .setPath('/v1/reception/phone-numbers/assignments/{phone_assignment_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 204,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'phone_assignment_id',
        value: phoneAssignmentId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }
}
