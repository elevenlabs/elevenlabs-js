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
import {
  BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost,
  bodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPostRequest,
} from '../types/BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost';
import {
  PostAgentAvatarResponseModel,
  postAgentAvatarResponseModel,
} from '../../../../../../../types/PostAgentAvatarResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';

export declare namespace AvatarClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Avatar operations.
 * Provides methods to interact with Avatar-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AvatarClient extends BaseService {
  protected createConfig?: Partial<BaseClientOptions>;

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
   * Sets the avatar for an agent displayed in the widget
   * @param {string} agentId - The id of an agent. This is returned on agent creation.
   * @param {ElevenLabs.agents.widget.BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost} request
   * @param {AvatarClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.PostAgentAvatarResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.widget.avatar.create("agent_3701k3ttaq12ewp8b7qv5rfyszkz", {
   *         avatarFile: fs.createReadStream("/path/to/your/file")
   *     })
   */
  create(
    agentId: string,
    request: ElevenLabs.agents.widget.BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost,
    requestOptions?: AvatarClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.PostAgentAvatarResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(agentId, request, requestOptions));
  }
  private async __create(
    agentId: string,
    request: ElevenLabs.agents.widget.BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost,
    requestOptions?: AvatarClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.PostAgentAvatarResponseModel>> {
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
      .setPath('/v1/convai/agents/{agent_id}/avatar')
      .setRequestSchema(bodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPostRequest)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: postAgentAvatarResponseModel,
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
    return this.client.callWithRawResponse<ElevenLabs.PostAgentAvatarResponseModel>(_request);
  }
}
