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
  GetAgentEmbedResponseModel,
  getAgentEmbedResponseModel,
} from '../../../../../types/GetAgentEmbedResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { GetWidgetRequest } from './requests';
import { AvatarClient } from '../resources/avatar/client/Client';

export declare namespace WidgetClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Widget operations.
 * Provides methods to interact with Widget-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class WidgetClient extends BaseService {
  protected _avatar: AvatarClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get avatar(): AvatarClient {
    return (this._avatar ??= new AvatarClient(this._options));
  }

  protected getConfig?: Partial<BaseClientOptions>;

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
   * Retrieve the widget configuration for an agent
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {ElevenLabs.agents.GetWidgetRequest} request
   * @param {WidgetClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetAgentEmbedResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.widget.get("agent_3701k3ttaq12ewp8b7qv5rfyszkz")
   */
  get(
    agentId: string,
    request: ElevenLabs.agents.GetWidgetRequest = {},
    requestOptions?: WidgetClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetAgentEmbedResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(agentId, request, requestOptions));
  }
  private async __get(
    agentId: string,
    request: ElevenLabs.agents.GetWidgetRequest = {},
    requestOptions?: WidgetClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetAgentEmbedResponseModel>> {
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
      .setPath('/v1/convai/agents/{agent_id}/widget')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getAgentEmbedResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'agent_id',
        value: agentId,
      })
      .addQueryParam({
        key: 'conversation_signature',
        value: request.conversationSignature,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetAgentEmbedResponseModel>(_request);
  }
}
