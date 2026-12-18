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
  ReceptionTeamMemberResponse,
  receptionTeamMemberResponse,
} from '../../../../../../../types/ReceptionTeamMemberResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { BodySmbUpdateTeamMemberRole, ListMembersRequest, RemoveMembersRequest } from './requests';
import { bodySmbUpdateTeamMemberRoleRequest } from '../types/BodySmbUpdateTeamMemberRole';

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

  protected updateRoleConfig?: Partial<BaseClientOptions>;

  protected removeConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for updateRole.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateRoleConfig(config: Partial<BaseClientOptions>): this {
    this.updateRoleConfig = config;
    return this;
  }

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
   * List the workspace's members, suspended members last.
   * @param {ElevenLabs.reception.team.ListMembersRequest} request
   * @param {MembersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionTeamMemberResponse[]>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.team.members.list({
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  list(
    request: ElevenLabs.reception.team.ListMembersRequest,
    requestOptions?: MembersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionTeamMemberResponse[]> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.reception.team.ListMembersRequest,
    requestOptions?: MembersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionTeamMemberResponse[]>> {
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
      .setPath('/v1/reception/team/members')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.list(receptionTeamMemberResponse),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionTeamMemberResponse[]>(_request);
  }

  /**
   * Promote a member to admin or demote an admin to member.
   * @param {string} userId - User ID of the member to update
   * @param {ElevenLabs.reception.team.BodySmbUpdateTeamMemberRole} request
   * @param {MembersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, string>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.team.members.updateRole("userId", {
   *         xiWorkspaceId: "xiWorkspaceId",
   *         role: "workspace_admin"
   *     })
   */
  updateRole(
    userId: string,
    request: ElevenLabs.reception.team.BodySmbUpdateTeamMemberRole,
    requestOptions?: MembersClient.RequestOptions,
  ): HttpResponsePromise<Record<string, string>> {
    return HttpResponsePromise.fromPromise(this.__updateRole(userId, request, requestOptions));
  }
  private async __updateRole(
    userId: string,
    request: ElevenLabs.reception.team.BodySmbUpdateTeamMemberRole,
    requestOptions?: MembersClient.RequestOptions,
  ): Promise<WithRawResponse<Record<string, string>>> {
    const resolvedConfig = this.getResolvedConfig(this.updateRoleConfig, requestOptions);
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
      .setMethod('PATCH')
      .setPath('/v1/reception/team/members/{user_id}')
      .setRequestSchema(bodySmbUpdateTeamMemberRoleRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), core.serialization.string()),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'user_id',
        value: userId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ role: request.role })
      .build();
    return this.client.callWithRawResponse<Record<string, string>>(_request);
  }

  /**
   * Remove a member from the workspace. Their seat goes to a suspended member, if any.
   * @param {string} userId - User ID of the member to remove
   * @param {ElevenLabs.reception.team.RemoveMembersRequest} request
   * @param {MembersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, string>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.team.members.remove("userId", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  remove(
    userId: string,
    request: ElevenLabs.reception.team.RemoveMembersRequest,
    requestOptions?: MembersClient.RequestOptions,
  ): HttpResponsePromise<Record<string, string>> {
    return HttpResponsePromise.fromPromise(this.__remove(userId, request, requestOptions));
  }
  private async __remove(
    userId: string,
    request: ElevenLabs.reception.team.RemoveMembersRequest,
    requestOptions?: MembersClient.RequestOptions,
  ): Promise<WithRawResponse<Record<string, string>>> {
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
      .setMethod('DELETE')
      .setPath('/v1/reception/team/members/{user_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), core.serialization.string()),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'user_id',
        value: userId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<Record<string, string>>(_request);
  }
}
