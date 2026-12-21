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
  WorkspaceGroupResponseModel,
  workspaceGroupResponseModel,
} from '../../../../../types/WorkspaceGroupResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  WorkspaceGroupByNameResponseModel,
  workspaceGroupByNameResponseModel,
} from '../../../../../types/WorkspaceGroupByNameResponseModel';
import { SearchGroupsRequest } from './requests';
import {
  UpdateWorkspaceGroupUsageLimitRequestModel,
  updateWorkspaceGroupUsageLimitRequestModelRequest,
} from '../types/UpdateWorkspaceGroupUsageLimitRequestModel';
import {
  UpdateWorkspaceGroupUsageLimitResponseModel,
  updateWorkspaceGroupUsageLimitResponseModel,
} from '../../../../../types/UpdateWorkspaceGroupUsageLimitResponseModel';
import { MembersClient } from '../resources/members/client/Client';

export declare namespace GroupsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Groups operations.
 * Provides methods to interact with Groups-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class GroupsClient extends BaseService {
  protected _members: MembersClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get members(): MembersClient {
    return (this._members ??= new MembersClient(this._options));
  }

  protected listConfig?: Partial<BaseClientOptions>;

  protected searchConfig?: Partial<BaseClientOptions>;

  protected updateUsageLimitConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for search.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSearchConfig(config: Partial<BaseClientOptions>): this {
    this.searchConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for updateUsageLimit.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateUsageLimitConfig(config: Partial<BaseClientOptions>): this {
    this.updateUsageLimitConfig = config;
    return this;
  }

  /**
   * Get all groups in the workspace
   * @param {GroupsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, ElevenLabs.WorkspaceGroupResponseModel>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.groups.list()
   */
  list(
    requestOptions?: GroupsClient.RequestOptions,
  ): HttpResponsePromise<Record<string, ElevenLabs.WorkspaceGroupResponseModel>> {
    return HttpResponsePromise.fromPromise(this.__list(requestOptions));
  }
  private async __list(
    requestOptions?: GroupsClient.RequestOptions,
  ): Promise<WithRawResponse<Record<string, ElevenLabs.WorkspaceGroupResponseModel>>> {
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
      .setPath('/v1/workspace/groups')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), workspaceGroupResponseModel),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .build();
    return this.client.callWithRawResponse<Record<string, ElevenLabs.WorkspaceGroupResponseModel>>(
      _request,
    );
  }

  /**
   * Searches for user groups in the workspace. Multiple or no groups may be returned.
   * @param {ElevenLabs.workspace.SearchGroupsRequest} request
   * @param {GroupsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WorkspaceGroupByNameResponseModel[]>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.groups.search({
   *         name: "name"
   *     })
   */
  search(
    request: ElevenLabs.workspace.SearchGroupsRequest,
    requestOptions?: GroupsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WorkspaceGroupByNameResponseModel[]> {
    return HttpResponsePromise.fromPromise(this.__search(request, requestOptions));
  }
  private async __search(
    request: ElevenLabs.workspace.SearchGroupsRequest,
    requestOptions?: GroupsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WorkspaceGroupByNameResponseModel[]>> {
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
      .setPath('/v1/workspace/groups/search')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.list(workspaceGroupByNameResponseModel),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'name',
        value: request.name,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WorkspaceGroupByNameResponseModel[]>(
      _request,
    );
  }

  /**
   * Sets the monthly credit usage limit of a billing group, or removes it with `unlimited`. Requires admin access.
   * @param {string} groupId - The ID of the target group.
   * @param {ElevenLabs.workspace.UpdateWorkspaceGroupUsageLimitRequestModel} request
   * @param {GroupsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.UpdateWorkspaceGroupUsageLimitResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.groups.updateUsageLimit("groupId", {
   *         usageLimit: 1
   *     })
   */
  updateUsageLimit(
    groupId: string,
    request: ElevenLabs.workspace.UpdateWorkspaceGroupUsageLimitRequestModel,
    requestOptions?: GroupsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.UpdateWorkspaceGroupUsageLimitResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__updateUsageLimit(groupId, request, requestOptions),
    );
  }
  private async __updateUsageLimit(
    groupId: string,
    request: ElevenLabs.workspace.UpdateWorkspaceGroupUsageLimitRequestModel,
    requestOptions?: GroupsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.UpdateWorkspaceGroupUsageLimitResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.updateUsageLimitConfig, requestOptions);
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
      .setPath('/v1/workspace/groups/{group_id}/usage-limit')
      .setRequestSchema(updateWorkspaceGroupUsageLimitRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: updateWorkspaceGroupUsageLimitResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'group_id',
        value: groupId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.UpdateWorkspaceGroupUsageLimitResponseModel>(
      _request,
    );
  }
}
