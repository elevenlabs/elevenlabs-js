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
import { bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostRequest } from '../types/BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost,
  DeleteDraftsRequest,
} from './requests';

export declare namespace DraftsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Drafts operations.
 * Provides methods to interact with Drafts-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class DraftsClient extends BaseService {
  protected createConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Create a new draft for an agent
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {ElevenLabs.agents.BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost} request
   * @param {DraftsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.drafts.create("agent_3701k3ttaq12ewp8b7qv5rfyszkz", {
   *         branchId: "agtbrch_8901k4t9z5defmb8vh3e9361y7nj",
   *         conversationConfig: {
   *             conversationConfig: {}
   *         },
   *         platformSettings: {
   *             platformSettings: {}
   *         },
   *         workflow: {},
   *         name: "name"
   *     })
   */
  create(
    agentId: string,
    request: ElevenLabs.agents.BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost,
    requestOptions?: DraftsClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__create(agentId, request, requestOptions));
  }
  private async __create(
    agentId: string,
    request: ElevenLabs.agents.BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost,
    requestOptions?: DraftsClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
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
      .setPath('/v1/convai/agents/{agent_id}/drafts')
      .setRequestSchema(bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addQueryParam({
        key: 'branch_id',
        value: request.branchId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        conversationConfig: request.conversationConfig,
        platformSettings: request.platformSettings,
        workflow: request.workflow,
        name: request.name,
        tags: request.tags,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }

  /**
   * Delete a draft for an agent
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {ElevenLabs.agents.DeleteDraftsRequest} request
   * @param {DraftsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.drafts.delete("agent_3701k3ttaq12ewp8b7qv5rfyszkz", {
   *         branchId: "agtbrch_8901k4t9z5defmb8vh3e9361y7nj"
   *     })
   */
  delete(
    agentId: string,
    request: ElevenLabs.agents.DeleteDraftsRequest,
    requestOptions?: DraftsClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__delete(agentId, request, requestOptions));
  }
  private async __delete(
    agentId: string,
    request: ElevenLabs.agents.DeleteDraftsRequest,
    requestOptions?: DraftsClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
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
      .setPath('/v1/convai/agents/{agent_id}/drafts')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addQueryParam({
        key: 'branch_id',
        value: request.branchId,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }
}
