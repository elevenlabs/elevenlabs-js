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
import { receptionCreateAgentRuleRequestRequest } from '../types/ReceptionCreateAgentRuleRequest';
import { AgentRule, agentRule } from '../../../../../../../types/AgentRule';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import {
  DeleteRulesRequest,
  ReceptionCreateAgentRuleRequest,
  ReceptionUpdateAgentRuleRequest,
} from './requests';
import { receptionUpdateAgentRuleRequestRequest } from '../types/ReceptionUpdateAgentRuleRequest';

export declare namespace RulesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Rules operations.
 * Provides methods to interact with Rules-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class RulesClient extends BaseService {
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
   * Add a behavioral rule to the named receptionist.
   * @param {string} agentId - ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.
   * @param {ElevenLabs.reception.receptionists.ReceptionCreateAgentRuleRequest} request
   * @param {RulesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AgentRule>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.receptionists.rules.create("agent_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId",
   *         title: "title",
   *         description: "description"
   *     })
   */
  create(
    agentId: string,
    request: ElevenLabs.reception.receptionists.ReceptionCreateAgentRuleRequest,
    requestOptions?: RulesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AgentRule> {
    return HttpResponsePromise.fromPromise(this.__create(agentId, request, requestOptions));
  }
  private async __create(
    agentId: string,
    request: ElevenLabs.reception.receptionists.ReceptionCreateAgentRuleRequest,
    requestOptions?: RulesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AgentRule>> {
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
      .setPath('/v1/reception/customer-facing-agents/{agent_id}/rules')
      .setRequestSchema(receptionCreateAgentRuleRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: agentRule,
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
        title: request.title,
        description: request.description,
        priority: request.priority,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AgentRule>(_request);
  }

  /**
   * Replace an existing rule on the named receptionist. Send every field: an omitted `priority` resets to `strict`.
   * @param {string} agentId - ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.
   * @param {string} ruleId - ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.
   * @param {ElevenLabs.reception.receptionists.ReceptionUpdateAgentRuleRequest} request
   * @param {RulesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AgentRule>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.receptionists.rules.update("agent_4801jx8k3m5n7p9q2r4s6t8v0w2y", "rule_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId",
   *         title: "title",
   *         description: "description"
   *     })
   */
  update(
    agentId: string,
    ruleId: string,
    request: ElevenLabs.reception.receptionists.ReceptionUpdateAgentRuleRequest,
    requestOptions?: RulesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AgentRule> {
    return HttpResponsePromise.fromPromise(this.__update(agentId, ruleId, request, requestOptions));
  }
  private async __update(
    agentId: string,
    ruleId: string,
    request: ElevenLabs.reception.receptionists.ReceptionUpdateAgentRuleRequest,
    requestOptions?: RulesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AgentRule>> {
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
      .setPath('/v1/reception/customer-facing-agents/{agent_id}/rules/{rule_id}')
      .setRequestSchema(receptionUpdateAgentRuleRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: agentRule,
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
        title: request.title,
        description: request.description,
        priority: request.priority,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AgentRule>(_request);
  }

  /**
   * Delete a rule from the named receptionist.
   * @param {string} agentId - ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.
   * @param {string} ruleId - ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.
   * @param {ElevenLabs.reception.receptionists.DeleteRulesRequest} request
   * @param {RulesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, string>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.receptionists.rules.delete("agent_4801jx8k3m5n7p9q2r4s6t8v0w2y", "rule_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  delete(
    agentId: string,
    ruleId: string,
    request: ElevenLabs.reception.receptionists.DeleteRulesRequest,
    requestOptions?: RulesClient.RequestOptions,
  ): HttpResponsePromise<Record<string, string>> {
    return HttpResponsePromise.fromPromise(this.__delete(agentId, ruleId, request, requestOptions));
  }
  private async __delete(
    agentId: string,
    ruleId: string,
    request: ElevenLabs.reception.receptionists.DeleteRulesRequest,
    requestOptions?: RulesClient.RequestOptions,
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
      .setPath('/v1/reception/customer-facing-agents/{agent_id}/rules/{rule_id}')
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
