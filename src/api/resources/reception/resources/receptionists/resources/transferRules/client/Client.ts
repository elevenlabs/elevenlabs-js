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
import { receptionCreateTransferRuleRequestRequest } from '../types/ReceptionCreateTransferRuleRequest';
import {
  ReceptionTransferRule,
  receptionTransferRule,
} from '../../../../../../../types/ReceptionTransferRule';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import {
  DeleteTransferRulesRequest,
  ReceptionCreateTransferRuleRequest,
  ReceptionUpdateTransferRuleRequest,
} from './requests';
import { receptionUpdateTransferRuleRequestRequest } from '../types/ReceptionUpdateTransferRuleRequest';

export declare namespace TransferRulesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for TransferRules operations.
 * Provides methods to interact with TransferRules-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TransferRulesClient extends BaseService {
  protected createConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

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
   * Add a phone forwarding rule to the named receptionist.
   * @param {string} agentId - ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.
   * @param {ElevenLabs.reception.receptionists.ReceptionCreateTransferRuleRequest} request
   * @param {TransferRulesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionTransferRule>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.receptionists.transferRules.create("agent_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId",
   *         label: "label",
   *         phoneNumber: "phoneNumber",
   *         condition: "condition"
   *     })
   */
  create(
    agentId: string,
    request: ElevenLabs.reception.receptionists.ReceptionCreateTransferRuleRequest,
    requestOptions?: TransferRulesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionTransferRule> {
    return HttpResponsePromise.fromPromise(this.__create(agentId, request, requestOptions));
  }
  private async __create(
    agentId: string,
    request: ElevenLabs.reception.receptionists.ReceptionCreateTransferRuleRequest,
    requestOptions?: TransferRulesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionTransferRule>> {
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
      .setPath('/v1/reception/customer-facing-agents/{agent_id}/transfer-rules')
      .setRequestSchema(receptionCreateTransferRuleRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionTransferRule,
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
      .addBody({
        label: request.label,
        phoneNumber: request.phoneNumber,
        condition: request.condition,
        postDialDigits: request.postDialDigits,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionTransferRule>(_request);
  }

  /**
   * Replace an existing transfer rule on the named receptionist. Send every field: an omitted `post_dial_digits` clears it.
   * @param {string} agentId - ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.
   * @param {string} ruleId - ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.
   * @param {ElevenLabs.reception.receptionists.ReceptionUpdateTransferRuleRequest} request
   * @param {TransferRulesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionTransferRule>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.receptionists.transferRules.update("agent_4801jx8k3m5n7p9q2r4s6t8v0w2y", "transferrule_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId",
   *         label: "label",
   *         phoneNumber: "phoneNumber",
   *         condition: "condition"
   *     })
   */
  update(
    agentId: string,
    ruleId: string,
    request: ElevenLabs.reception.receptionists.ReceptionUpdateTransferRuleRequest,
    requestOptions?: TransferRulesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionTransferRule> {
    return HttpResponsePromise.fromPromise(this.__update(agentId, ruleId, request, requestOptions));
  }
  private async __update(
    agentId: string,
    ruleId: string,
    request: ElevenLabs.reception.receptionists.ReceptionUpdateTransferRuleRequest,
    requestOptions?: TransferRulesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionTransferRule>> {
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
      .setPath('/v1/reception/customer-facing-agents/{agent_id}/transfer-rules/{rule_id}')
      .setRequestSchema(receptionUpdateTransferRuleRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionTransferRule,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addPathParam({
        key: 'rule_id',
        value: ruleId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        label: request.label,
        phoneNumber: request.phoneNumber,
        condition: request.condition,
        postDialDigits: request.postDialDigits,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionTransferRule>(_request);
  }

  /**
   * Delete a transfer rule from the named receptionist.
   * @param {string} agentId - ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.
   * @param {string} ruleId - ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.
   * @param {ElevenLabs.reception.receptionists.DeleteTransferRulesRequest} request
   * @param {TransferRulesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, string>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.receptionists.transferRules.delete("agent_4801jx8k3m5n7p9q2r4s6t8v0w2y", "transferrule_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  delete(
    agentId: string,
    ruleId: string,
    request: ElevenLabs.reception.receptionists.DeleteTransferRulesRequest,
    requestOptions?: TransferRulesClient.RequestOptions,
  ): HttpResponsePromise<Record<string, string>> {
    return HttpResponsePromise.fromPromise(this.__delete(agentId, ruleId, request, requestOptions));
  }
  private async __delete(
    agentId: string,
    ruleId: string,
    request: ElevenLabs.reception.receptionists.DeleteTransferRulesRequest,
    requestOptions?: TransferRulesClient.RequestOptions,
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
      .setPath('/v1/reception/customer-facing-agents/{agent_id}/transfer-rules/{rule_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), core.serialization.string()),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addPathParam({
        key: 'rule_id',
        value: ruleId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<Record<string, string>>(_request);
  }
}
