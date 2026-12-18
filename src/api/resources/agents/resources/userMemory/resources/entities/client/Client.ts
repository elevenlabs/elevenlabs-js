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
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';

export declare namespace EntitiesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Entities operations.
 * Provides methods to interact with Entities-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class EntitiesClient extends BaseService {
  protected deleteConfig?: Partial<BaseClientOptions>;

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
   * Delete a person, place or thing this agent remembers from an end user's conversations, together with everything it remembers about it. The agent may learn about it again from later conversations. It still reads the user's recent conversations verbatim, so it can come across it there until those conversations are erased with Erase User Memory or deleted with Delete Conversation.
   * @param {string} agentId - The id of an agent.
   * @param {string} entityId - ID of the entity, as listed by Export User Memory.
   * @param {EntitiesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.userMemory.entities.delete("agent_3701k3ttaq12ewp8b7qv5rfyszkz", "umen_01k6m3w9xq4f2c8t7n5b0r1d2e")
   */
  delete(
    agentId: string,
    entityId: string,
    requestOptions?: EntitiesClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__delete(agentId, entityId, requestOptions));
  }
  private async __delete(
    agentId: string,
    entityId: string,
    requestOptions?: EntitiesClient.RequestOptions,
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
      .setPath('/v1/convai/agents/{agent_id}/user-memory/entities/{entity_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 204,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addPathParam({
        key: 'entity_id',
        value: entityId,
      })
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }
}
