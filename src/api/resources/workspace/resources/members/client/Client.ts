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
  WorkspaceMemberResponseModel,
  workspaceMemberResponseModel,
} from '../../../../../types/WorkspaceMemberResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { UpdateMemberRequest, updateMemberRequestRequest } from '../types/UpdateMemberRequest';
import {
  UpdateWorkspaceMemberResponseModel,
  updateWorkspaceMemberResponseModel,
} from '../../../../../types/UpdateWorkspaceMemberResponseModel';
import {
  GetMemberUsageLimitResponseModel,
  getMemberUsageLimitResponseModel,
} from '../../../../../types/GetMemberUsageLimitResponseModel';
import {
  UpdateMemberUsageLimitRequestModel,
  updateMemberUsageLimitRequestModelRequest,
} from '../types/UpdateMemberUsageLimitRequestModel';
import {
  UpdateMemberUsageLimitResponseModel,
  updateMemberUsageLimitResponseModel,
} from '../../../../../types/UpdateMemberUsageLimitResponseModel';

export declare namespace MembersClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Members operations.
 * Provides methods to interact with Members-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class MembersClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected getUsageLimitConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for update.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.updateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getUsageLimit.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetUsageLimitConfig(config: Partial<BaseClientOptions>): this {
    this.getUsageLimitConfig = config;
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
   * Gets a list of all members of the workspace, including locked members. Service accounts are excluded. Requires the workspace_members_read permission.
   * @param {MembersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WorkspaceMemberResponseModel[]>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.members.list()
   */
  list(
    requestOptions?: MembersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WorkspaceMemberResponseModel[]> {
    return HttpResponsePromise.fromPromise(this.__list(requestOptions));
  }
  private async __list(
    requestOptions?: MembersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WorkspaceMemberResponseModel[]>> {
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
      .setPath('/v1/workspace/members')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.list(workspaceMemberResponseModel),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WorkspaceMemberResponseModel[]>(_request);
  }

  /**
   * Updates attributes of a workspace member. Apart from the email identifier, all parameters will remain unchanged unless specified. This endpoint may only be called by workspace administrators.
   * @param {ElevenLabs.workspace.UpdateMemberRequest} request
   * @param {MembersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.UpdateWorkspaceMemberResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.members.update({
   *         email: "email"
   *     })
   */
  update(
    request: ElevenLabs.workspace.UpdateMemberRequest,
    requestOptions?: MembersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.UpdateWorkspaceMemberResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(request, requestOptions));
  }
  private async __update(
    request: ElevenLabs.workspace.UpdateMemberRequest,
    requestOptions?: MembersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.UpdateWorkspaceMemberResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.updateConfig, requestOptions);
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
      .setPath('/v1/workspace/members')
      .setRequestSchema(updateMemberRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: updateWorkspaceMemberResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.UpdateWorkspaceMemberResponseModel>(_request);
  }

  /**
   * Returns the monthly credit usage limit of a workspace member or service account. Limited to workspace administrators and to service accounts with the `usage_limits_manage` workspace permission.
   * @param {string} userId - User ID of the target user.
   * @param {MembersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetMemberUsageLimitResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.members.getUsageLimit("userId")
   */
  getUsageLimit(
    userId: string,
    requestOptions?: MembersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetMemberUsageLimitResponseModel> {
    return HttpResponsePromise.fromPromise(this.__getUsageLimit(userId, requestOptions));
  }
  private async __getUsageLimit(
    userId: string,
    requestOptions?: MembersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetMemberUsageLimitResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getUsageLimitConfig, requestOptions);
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
      .setPath('/v1/workspace/members/{user_id}/usage-limit')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getMemberUsageLimitResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'user_id',
        value: userId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetMemberUsageLimitResponseModel>(_request);
  }

  /**
   * Sets or clears the monthly credit usage limit of a workspace member or service account. Limited to workspace administrators and to service accounts with the `usage_limits_manage` workspace permission.
   * @param {string} userId - User ID of the target user.
   * @param {ElevenLabs.workspace.UpdateMemberUsageLimitRequestModel} request
   * @param {MembersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.UpdateMemberUsageLimitResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.members.updateUsageLimit("userId", {
   *         usageLimit: 1
   *     })
   */
  updateUsageLimit(
    userId: string,
    request: ElevenLabs.workspace.UpdateMemberUsageLimitRequestModel,
    requestOptions?: MembersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.UpdateMemberUsageLimitResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__updateUsageLimit(userId, request, requestOptions),
    );
  }
  private async __updateUsageLimit(
    userId: string,
    request: ElevenLabs.workspace.UpdateMemberUsageLimitRequestModel,
    requestOptions?: MembersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.UpdateMemberUsageLimitResponseModel>> {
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
      .setPath('/v1/workspace/members/{user_id}/usage-limit')
      .setRequestSchema(updateMemberUsageLimitRequestModelRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: updateMemberUsageLimitResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'user_id',
        value: userId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.UpdateMemberUsageLimitResponseModel>(
      _request,
    );
  }
}
