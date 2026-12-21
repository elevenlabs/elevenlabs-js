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
  BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost,
  bodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePostRequest,
} from '../types/BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost';
import {
  DeleteWorkspaceGroupMemberResponseModel,
  deleteWorkspaceGroupMemberResponseModel,
} from '../../../../../../../types/DeleteWorkspaceGroupMemberResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import {
  AddMemberToGroupRequest,
  addMemberToGroupRequestRequest,
} from '../types/AddMemberToGroupRequest';
import {
  AddWorkspaceGroupMemberResponseModel,
  addWorkspaceGroupMemberResponseModel,
} from '../../../../../../../types/AddWorkspaceGroupMemberResponseModel';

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
  protected removeConfig?: Partial<BaseClientOptions>;

  protected addConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for remove.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRemoveConfig(config: Partial<BaseClientOptions>): this {
    this.removeConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for add.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAddConfig(config: Partial<BaseClientOptions>): this {
    this.addConfig = config;
    return this;
  }

  /**
   * Removes a member from the specified group. Requires `group_members_manage` permission.
   * @param {string} groupId - The ID of the target group.
   * @param {ElevenLabs.workspace.groups.BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost} request
   * @param {MembersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DeleteWorkspaceGroupMemberResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.groups.members.remove("groupId", {
   *         email: "email"
   *     })
   */
  remove(
    groupId: string,
    request: ElevenLabs.workspace.groups.BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost,
    requestOptions?: MembersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DeleteWorkspaceGroupMemberResponseModel> {
    return HttpResponsePromise.fromPromise(this.__remove(groupId, request, requestOptions));
  }
  private async __remove(
    groupId: string,
    request: ElevenLabs.workspace.groups.BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost,
    requestOptions?: MembersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DeleteWorkspaceGroupMemberResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.removeConfig, requestOptions);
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
      .setPath('/v1/workspace/groups/{group_id}/members/remove')
      .setRequestSchema(
        bodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePostRequest,
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: deleteWorkspaceGroupMemberResponseModel,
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
    return this.client.callWithRawResponse<ElevenLabs.DeleteWorkspaceGroupMemberResponseModel>(
      _request,
    );
  }

  /**
   * Adds a member of your workspace to the specified group. Requires `group_members_manage` permission.
   * @param {string} groupId - The ID of the target group.
   * @param {ElevenLabs.workspace.groups.AddMemberToGroupRequest} request
   * @param {MembersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddWorkspaceGroupMemberResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.groups.members.add("groupId", {
   *         email: "email"
   *     })
   */
  add(
    groupId: string,
    request: ElevenLabs.workspace.groups.AddMemberToGroupRequest,
    requestOptions?: MembersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddWorkspaceGroupMemberResponseModel> {
    return HttpResponsePromise.fromPromise(this.__add(groupId, request, requestOptions));
  }
  private async __add(
    groupId: string,
    request: ElevenLabs.workspace.groups.AddMemberToGroupRequest,
    requestOptions?: MembersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AddWorkspaceGroupMemberResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.addConfig, requestOptions);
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
      .setPath('/v1/workspace/groups/{group_id}/members')
      .setRequestSchema(addMemberToGroupRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: addWorkspaceGroupMemberResponseModel,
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
    return this.client.callWithRawResponse<ElevenLabs.AddWorkspaceGroupMemberResponseModel>(
      _request,
    );
  }
}
