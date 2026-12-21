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
  ListResponseAgentDeploymentHistoryItem,
  listResponseAgentDeploymentHistoryItem,
} from '../../../../../types/ListResponseAgentDeploymentHistoryItem';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListDeploymentsRequest } from './requests';
import {
  BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost,
  bodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPostRequest,
} from '../types/BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost';
import {
  AgentDeploymentResponse,
  agentDeploymentResponse,
} from '../../../../../types/AgentDeploymentResponse';

export declare namespace DeploymentsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Deployments operations.
 * Provides methods to interact with Deployments-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class DeploymentsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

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
   * List the traffic split history of an agent, newest first
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {ElevenLabs.agents.ListDeploymentsRequest} request
   * @param {DeploymentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ListResponseAgentDeploymentHistoryItem>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.deployments.list("agent_3701k3ttaq12ewp8b7qv5rfyszkz")
   */
  list(
    agentId: string,
    request: ElevenLabs.agents.ListDeploymentsRequest = {},
    requestOptions?: DeploymentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ListResponseAgentDeploymentHistoryItem> {
    return HttpResponsePromise.fromPromise(this.__list(agentId, request, requestOptions));
  }
  private async __list(
    agentId: string,
    request: ElevenLabs.agents.ListDeploymentsRequest = {},
    requestOptions?: DeploymentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ListResponseAgentDeploymentHistoryItem>> {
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
      .setPath('/v1/convai/agents/{agent_id}/deployments')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: listResponseAgentDeploymentHistoryItem,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addQueryParam({
        key: 'page',
        value: request.page,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ListResponseAgentDeploymentHistoryItem>(
      _request,
    );
  }

  /**
   * Create a new deployment for an agent
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {ElevenLabs.agents.BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost} request
   * @param {DeploymentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AgentDeploymentResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.deployments.create("agent_3701k3ttaq12ewp8b7qv5rfyszkz", {
   *         deploymentRequest: {
   *             requests: [{
   *                 branchId: "agtbrch_8901k4t9z5defmb8vh3e9361y7nj",
   *                 deploymentStrategy: {}
   *             }]
   *         }
   *     })
   */
  create(
    agentId: string,
    request: ElevenLabs.agents.BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost,
    requestOptions?: DeploymentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AgentDeploymentResponse> {
    return HttpResponsePromise.fromPromise(this.__create(agentId, request, requestOptions));
  }
  private async __create(
    agentId: string,
    request: ElevenLabs.agents.BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost,
    requestOptions?: DeploymentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AgentDeploymentResponse>> {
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
      .setPath('/v1/convai/agents/{agent_id}/deployments')
      .setRequestSchema(bodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: agentDeploymentResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AgentDeploymentResponse>(_request);
  }
}
