import * as core from '../../../../../../../../../../core';
import type * as ElevenLabs from '../../../../../../../../..';
import { BaseService } from '../../../../../../../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../../../../../../../http/types';
import { RequestBuilder } from '../../../../../../../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../../../../../../../http/serialization/base-serializer';
import { ElevenLabsError } from '../../../../../../../../../../http/errors/throwable-error';
import {
  HttpResponsePromise,
  WithRawResponse,
} from '../../../../../../../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../../../../../../../http/utils/supplier';
import { ElevenLabsEnvironment } from '../../../../../../../../../../http/environment';
import {
  GetSummariesResponseValue,
  getSummariesResponseValue,
} from '../types/GetSummariesResponseValue';
import { HttpValidationError } from '../../../../../../../../../types/HttpValidationError';
import { GetSummariesRequest } from './requests';

export declare namespace SummariesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Summaries operations.
 * Provides methods to interact with Summaries-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SummariesClient extends BaseService {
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
   * Gets multiple knowledge base document summaries by their IDs.
   * @param {ElevenLabs.agents.knowledgeBase.documents.GetSummariesRequest} request
   * @param {SummariesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, ElevenLabs.agents.knowledgeBase.documents.GetSummariesResponseValue>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.knowledgeBase.documents.summaries.get()
   */
  get(
    request: ElevenLabs.agents.knowledgeBase.documents.GetSummariesRequest = {},
    requestOptions?: SummariesClient.RequestOptions,
  ): HttpResponsePromise<
    Record<string, ElevenLabs.agents.knowledgeBase.documents.GetSummariesResponseValue>
  > {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: ElevenLabs.agents.knowledgeBase.documents.GetSummariesRequest = {},
    requestOptions?: SummariesClient.RequestOptions,
  ): Promise<
    WithRawResponse<
      Record<string, ElevenLabs.agents.knowledgeBase.documents.GetSummariesResponseValue>
    >
  > {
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
      .setPath('/v1/convai/knowledge-base/summaries')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), getSummariesResponseValue),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'document_ids',
        value: request.documentIds,
      })
      .build();
    return this.client.callWithRawResponse<
      Record<string, ElevenLabs.agents.knowledgeBase.documents.GetSummariesResponseValue>
    >(_request);
  }
}
