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
  BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost,
  bodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPostRequest,
} from '../types/BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost';
import {
  PostAgentHoldAudioResponseModel,
  postAgentHoldAudioResponseModel,
} from '../../../../../types/PostAgentHoldAudioResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  DeleteAgentHoldAudioResponseModel,
  deleteAgentHoldAudioResponseModel,
} from '../../../../../types/DeleteAgentHoldAudioResponseModel';

export declare namespace HoldAudioClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for HoldAudio operations.
 * Provides methods to interact with HoldAudio-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class HoldAudioClient extends BaseService {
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
   * Sets the custom hold audio played on loop to callers waiting in the agent's concurrency wait queue. Replaces any previously uploaded clip.
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {ElevenLabs.agents.BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost} request
   * @param {HoldAudioClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.PostAgentHoldAudioResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.holdAudio.create("agent_3701k3ttaq12ewp8b7qv5rfyszkz", {
   *         holdAudioFile: fs.createReadStream("/path/to/your/file")
   *     })
   */
  create(
    agentId: string,
    request: ElevenLabs.agents.BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost,
    requestOptions?: HoldAudioClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.PostAgentHoldAudioResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(agentId, request, requestOptions));
  }
  private async __create(
    agentId: string,
    request: ElevenLabs.agents.BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost,
    requestOptions?: HoldAudioClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.PostAgentHoldAudioResponseModel>> {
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
      .setPath('/v1/convai/agents/{agent_id}/hold-audio')
      .setRequestSchema(bodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: postAgentHoldAudioResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.PostAgentHoldAudioResponseModel>(_request);
  }

  /**
   * Removes the agent's custom hold audio; queued callers hear the default hold tone again.
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {HoldAudioClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DeleteAgentHoldAudioResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.holdAudio.delete("agent_3701k3ttaq12ewp8b7qv5rfyszkz")
   */
  delete(
    agentId: string,
    requestOptions?: HoldAudioClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DeleteAgentHoldAudioResponseModel> {
    return HttpResponsePromise.fromPromise(this.__delete(agentId, requestOptions));
  }
  private async __delete(
    agentId: string,
    requestOptions?: HoldAudioClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DeleteAgentHoldAudioResponseModel>> {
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
      .setPath('/v1/convai/agents/{agent_id}/hold-audio')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: deleteAgentHoldAudioResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DeleteAgentHoldAudioResponseModel>(_request);
  }
}
