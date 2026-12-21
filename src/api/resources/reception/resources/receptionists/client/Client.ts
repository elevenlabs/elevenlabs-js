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
  ReceptionCustomerFacingAgentResponse,
  receptionCustomerFacingAgentResponse,
} from '../../../../../types/ReceptionCustomerFacingAgentResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  ActivateReceptionistsRequest,
  ListReceptionistsRequest,
  ReceptionUpdateCustomerFacingAgentRequest,
} from './requests';
import { receptionUpdateCustomerFacingAgentRequestRequest } from '../types/ReceptionUpdateCustomerFacingAgentRequest';
import { RulesClient } from '../resources/rules/client/Client';
import { ConversationsClient } from '../resources/conversations/client/Client';
import { ProceduresClient } from '../resources/procedures/client/Client';
import { TransferRulesClient } from '../resources/transferRules/client/Client';

export declare namespace ReceptionistsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Receptionists operations.
 * Provides methods to interact with Receptionists-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ReceptionistsClient extends BaseService {
  protected _rules: RulesClient | undefined;
  protected _conversations: ConversationsClient | undefined;
  protected _procedures: ProceduresClient | undefined;
  protected _transferRules: TransferRulesClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get rules(): RulesClient {
    return (this._rules ??= new RulesClient(this._options));
  }

  public get conversations(): ConversationsClient {
    return (this._conversations ??= new ConversationsClient(this._options));
  }

  public get procedures(): ProceduresClient {
    return (this._procedures ??= new ProceduresClient(this._options));
  }

  public get transferRules(): TransferRulesClient {
    return (this._transferRules ??= new TransferRulesClient(this._options));
  }

  protected listConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected activateConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for update.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.updateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for activate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setActivateConfig(config: Partial<BaseClientOptions>): this {
    this.activateConfig = config;
    return this;
  }

  /**
   * List every customer-facing receptionist for the workspace.
   * @param {ElevenLabs.reception.ListReceptionistsRequest} request
   * @param {ReceptionistsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionCustomerFacingAgentResponse[]>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.receptionists.list({
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  list(
    request: ElevenLabs.reception.ListReceptionistsRequest,
    requestOptions?: ReceptionistsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionCustomerFacingAgentResponse[]> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.reception.ListReceptionistsRequest,
    requestOptions?: ReceptionistsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionCustomerFacingAgentResponse[]>> {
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
      .setPath('/v1/reception/customer-facing-agents')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.list(receptionCustomerFacingAgentResponse),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionCustomerFacingAgentResponse[]>(
      _request,
    );
  }

  /**
   * Update a receptionist's display name, config and/or widget appearance.
   * @param {string} agentId - ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.
   * @param {ElevenLabs.reception.ReceptionUpdateCustomerFacingAgentRequest} request
   * @param {ReceptionistsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionCustomerFacingAgentResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.receptionists.update("agent_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  update(
    agentId: string,
    request: ElevenLabs.reception.ReceptionUpdateCustomerFacingAgentRequest,
    requestOptions?: ReceptionistsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionCustomerFacingAgentResponse> {
    return HttpResponsePromise.fromPromise(this.__update(agentId, request, requestOptions));
  }
  private async __update(
    agentId: string,
    request: ElevenLabs.reception.ReceptionUpdateCustomerFacingAgentRequest,
    requestOptions?: ReceptionistsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionCustomerFacingAgentResponse>> {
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
      .setPath('/v1/reception/customer-facing-agents/{agent_id}')
      .setRequestSchema(receptionUpdateCustomerFacingAgentRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionCustomerFacingAgentResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ config: request.config, name: request.name, widget: request.widget })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionCustomerFacingAgentResponse>(
      _request,
    );
  }

  /**
   * Re-activate a deactivated receptionist. Fails with `quota_exceeded` when the plan has no free receptionist slot.
   * @param {string} agentId - ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.
   * @param {ElevenLabs.reception.ActivateReceptionistsRequest} request
   * @param {ReceptionistsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionCustomerFacingAgentResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.receptionists.activate("agent_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  activate(
    agentId: string,
    request: ElevenLabs.reception.ActivateReceptionistsRequest,
    requestOptions?: ReceptionistsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionCustomerFacingAgentResponse> {
    return HttpResponsePromise.fromPromise(this.__activate(agentId, request, requestOptions));
  }
  private async __activate(
    agentId: string,
    request: ElevenLabs.reception.ActivateReceptionistsRequest,
    requestOptions?: ReceptionistsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionCustomerFacingAgentResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.activateConfig, requestOptions);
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
      .setPath('/v1/reception/customer-facing-agents/{agent_id}/activate')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionCustomerFacingAgentResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionCustomerFacingAgentResponse>(
      _request,
    );
  }
}
