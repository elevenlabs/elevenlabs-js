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
  GetAnalysisItemDependentAgentsResponseModel,
  getAnalysisItemDependentAgentsResponseModel,
} from '../../../../../../../types/GetAnalysisItemDependentAgentsResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { GetDependentAgentsRequest } from './requests';

export declare namespace DependentAgentsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for DependentAgents operations.
 * Provides methods to interact with DependentAgents-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class DependentAgentsClient extends BaseService {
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
   * Get a list of agents (and branches) that reference this analysis item.
   * @param {string} analysisItemId - ID of the requested analysis item.
   * @param {ElevenLabs.agents.analysisItems.GetDependentAgentsRequest} request
   * @param {DependentAgentsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetAnalysisItemDependentAgentsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.analysisItems.dependentAgents.get("analysisItemId")
   */
  get(
    analysisItemId: string,
    request: ElevenLabs.agents.analysisItems.GetDependentAgentsRequest = {},
    requestOptions?: DependentAgentsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetAnalysisItemDependentAgentsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(analysisItemId, request, requestOptions));
  }
  private async __get(
    analysisItemId: string,
    request: ElevenLabs.agents.analysisItems.GetDependentAgentsRequest = {},
    requestOptions?: DependentAgentsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetAnalysisItemDependentAgentsResponseModel>> {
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
      .setPath('/v1/convai/analysis-items/{analysis_item_id}/dependent-agents')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getAnalysisItemDependentAgentsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'analysis_item_id',
        value: analysisItemId,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetAnalysisItemDependentAgentsResponseModel>(
      _request,
    );
  }
}
