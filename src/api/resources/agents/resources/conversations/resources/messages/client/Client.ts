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
  MessagesSearchResponse,
  messagesSearchResponse,
} from '../../../../../../../types/MessagesSearchResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { SearchMessagesRequest, TextSearchMessagesRequest } from './requests';

export declare namespace MessagesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Messages operations.
 * Provides methods to interact with Messages-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class MessagesClient extends BaseService {
  protected textSearchConfig?: Partial<BaseClientOptions>;

  protected searchConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for textSearch.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setTextSearchConfig(config: Partial<BaseClientOptions>): this {
    this.textSearchConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for search.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSearchConfig(config: Partial<BaseClientOptions>): this {
    this.searchConfig = config;
    return this;
  }

  /**
   * Search through conversation transcript messages by full-text and fuzzy search
   * @param {ElevenLabs.agents.conversations.TextSearchMessagesRequest} request
   * @param {MessagesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.MessagesSearchResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.messages.textSearch({
   *         textQuery: "textQuery"
   *     })
   */
  textSearch(
    request: ElevenLabs.agents.conversations.TextSearchMessagesRequest,
    requestOptions?: MessagesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.MessagesSearchResponse> {
    return HttpResponsePromise.fromPromise(this.__textSearch(request, requestOptions));
  }
  private async __textSearch(
    request: ElevenLabs.agents.conversations.TextSearchMessagesRequest,
    requestOptions?: MessagesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.MessagesSearchResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.textSearchConfig, requestOptions);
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
      .setPath('/v1/convai/conversations/messages/text-search')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: messagesSearchResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'text_query',
        value: request.textQuery,
      })
      .addQueryParam({
        key: 'agent_id',
        value: request.agentId,
      })
      .addQueryParam({
        key: 'visited_agent_ids',
        value: request.visitedAgentIds,
      })
      .addQueryParam({
        key: 'visited_agent_branch_ids',
        value: request.visitedAgentBranchIds,
      })
      .addQueryParam({
        key: 'triggered_procedure_ids',
        value: request.triggeredProcedureIds,
      })
      .addQueryParam({
        key: 'call_successful',
        value: request.callSuccessful,
      })
      .addQueryParam({
        key: 'call_start_before_unix',
        value: request.callStartBeforeUnix,
      })
      .addQueryParam({
        key: 'call_start_after_unix',
        value: request.callStartAfterUnix,
      })
      .addQueryParam({
        key: 'call_duration_min_secs',
        value: request.callDurationMinSecs,
      })
      .addQueryParam({
        key: 'call_duration_max_secs',
        value: request.callDurationMaxSecs,
      })
      .addQueryParam({
        key: 'rating_max',
        value: request.ratingMax,
      })
      .addQueryParam({
        key: 'rating_min',
        value: request.ratingMin,
      })
      .addQueryParam({
        key: 'has_feedback_comment',
        value: request.hasFeedbackComment,
      })
      .addQueryParam({
        key: 'user_id',
        value: request.userId,
      })
      .addQueryParam({
        key: 'evaluation_params',
        value: request.evaluationParams,
      })
      .addQueryParam({
        key: 'data_collection_params',
        value: request.dataCollectionParams,
      })
      .addQueryParam({
        key: 'dynamic_variable_params',
        value: request.dynamicVariableParams,
      })
      .addQueryParam({
        key: 'tool_names',
        value: request.toolNames,
      })
      .addQueryParam({
        key: 'tool_names_successful',
        value: request.toolNamesSuccessful,
      })
      .addQueryParam({
        key: 'tool_names_errored',
        value: request.toolNamesErrored,
      })
      .addQueryParam({
        key: 'tool_ids',
        value: request.toolIds,
      })
      .addQueryParam({
        key: 'tool_ids_successful',
        value: request.toolIdsSuccessful,
      })
      .addQueryParam({
        key: 'tool_ids_errored',
        value: request.toolIdsErrored,
      })
      .addQueryParam({
        key: 'include_invalid_tool_calls',
        value: request.includeInvalidToolCalls,
      })
      .addQueryParam({
        key: 'main_languages',
        value: request.mainLanguages,
      })
      .addQueryParam({
        key: 'phone_number_ids',
        value: request.phoneNumberIds,
      })
      .addQueryParam({
        key: 'whatsapp_phone_number_ids',
        value: request.whatsappPhoneNumberIds,
      })
      .addQueryParam({
        key: 'exclude_statuses',
        value: request.excludeStatuses,
      })
      .addQueryParam({
        key: 'termination_reasons',
        value: request.terminationReasons,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'summary_mode',
        value: request.summaryMode,
      })
      .addQueryParam({
        key: 'conversation_initiation_source',
        value: request.conversationInitiationSource,
      })
      .addQueryParam({
        key: 'text_only',
        value: request.textOnly,
      })
      .addQueryParam({
        key: 'conversation_product_type',
        value: request.conversationProductType,
      })
      .addQueryParam({
        key: 'branch_id',
        value: request.branchId,
      })
      .addQueryParam({
        key: 'version_id',
        value: request.versionId,
      })
      .addQueryParam({
        key: 'topic_ids',
        value: request.topicIds,
      })
      .addQueryParam({
        key: 'sort_by',
        value: request.sortBy,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.MessagesSearchResponse>(_request);
  }

  /**
   * Search conversation transcripts by semantic similarity to surface relevant messages based on meaning and intent, rather than exact keyword matches
   * @param {ElevenLabs.agents.conversations.SearchMessagesRequest} request
   * @param {MessagesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.MessagesSearchResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.conversations.messages.search({
   *         textQuery: "textQuery"
   *     })
   */
  search(
    request: ElevenLabs.agents.conversations.SearchMessagesRequest,
    requestOptions?: MessagesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.MessagesSearchResponse> {
    return HttpResponsePromise.fromPromise(this.__search(request, requestOptions));
  }
  private async __search(
    request: ElevenLabs.agents.conversations.SearchMessagesRequest,
    requestOptions?: MessagesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.MessagesSearchResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.searchConfig, requestOptions);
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
      .setPath('/v1/convai/conversations/messages/smart-search')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: messagesSearchResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'text_query',
        value: request.textQuery,
      })
      .addQueryParam({
        key: 'agent_id',
        value: request.agentId,
      })
      .addQueryParam({
        key: 'branch_id',
        value: request.branchId,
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
    return this.client.callWithRawResponse<ElevenLabs.MessagesSearchResponse>(_request);
  }
}
