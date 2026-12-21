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
  ReceptionResellerWorkspaceTeamResponse,
  receptionResellerWorkspaceTeamResponse,
} from '../../../../../../../types/ReceptionResellerWorkspaceTeamResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import {
  CreateTeamInviteRequest,
  createTeamInviteRequestRequest,
} from '../../../../../../../types/CreateTeamInviteRequest';
import {
  BodySmbResellerResendWorkspaceInvite,
  bodySmbResellerResendWorkspaceInviteRequest,
} from '../types/BodySmbResellerResendWorkspaceInvite';
import {
  BodySmbResellerRevokeWorkspaceInvite,
  bodySmbResellerRevokeWorkspaceInviteRequest,
} from '../types/BodySmbResellerRevokeWorkspaceInvite';

export declare namespace TeamClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Team operations.
 * Provides methods to interact with Team-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TeamClient extends BaseService {
  protected getConfig?: Partial<BaseClientOptions>;

  protected inviteConfig?: Partial<BaseClientOptions>;

  protected resendInviteConfig?: Partial<BaseClientOptions>;

  protected revokeInviteConfig?: Partial<BaseClientOptions>;

  protected removeMemberConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for invite.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setInviteConfig(config: Partial<BaseClientOptions>): this {
    this.inviteConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for resendInvite.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setResendInviteConfig(config: Partial<BaseClientOptions>): this {
    this.resendInviteConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for revokeInvite.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRevokeInviteConfig(config: Partial<BaseClientOptions>): this {
    this.revokeInviteConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for removeMember.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRemoveMemberConfig(config: Partial<BaseClientOptions>): this {
    this.removeMemberConfig = config;
    return this;
  }

  /**
   * The workspace's members, pending invites and team cap.
   * @param {string} workspaceId - ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.
   * @param {TeamClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionResellerWorkspaceTeamResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.workspaces.team.get("3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93")
   */
  get(
    workspaceId: string,
    requestOptions?: TeamClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionResellerWorkspaceTeamResponse> {
    return HttpResponsePromise.fromPromise(this.__get(workspaceId, requestOptions));
  }
  private async __get(
    workspaceId: string,
    requestOptions?: TeamClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionResellerWorkspaceTeamResponse>> {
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
      .setPath('/v1/reception/reseller/workspaces/{workspace_id}/team')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionResellerWorkspaceTeamResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'workspace_id',
        value: workspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionResellerWorkspaceTeamResponse>(
      _request,
    );
  }

  /**
   * Email an invite to join the workspace, within the plan's team limit. Returns the updated team.
   * @param {string} workspaceId - ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.
   * @param {ElevenLabs.CreateTeamInviteRequest} request
   * @param {TeamClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionResellerWorkspaceTeamResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.workspaces.team.invite("3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93", {
   *         email: "sam@example.com"
   *     })
   */
  invite(
    workspaceId: string,
    request: ElevenLabs.CreateTeamInviteRequest,
    requestOptions?: TeamClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionResellerWorkspaceTeamResponse> {
    return HttpResponsePromise.fromPromise(this.__invite(workspaceId, request, requestOptions));
  }
  private async __invite(
    workspaceId: string,
    request: ElevenLabs.CreateTeamInviteRequest,
    requestOptions?: TeamClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionResellerWorkspaceTeamResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.inviteConfig, requestOptions);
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
      .setPath('/v1/reception/reseller/workspaces/{workspace_id}/team/invites')
      .setRequestSchema(createTeamInviteRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionResellerWorkspaceTeamResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'workspace_id',
        value: workspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionResellerWorkspaceTeamResponse>(
      _request,
    );
  }

  /**
   * Email a pending invite again. Returns the updated team.
   * @param {string} workspaceId - ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.
   * @param {ElevenLabs.reception.workspaces.BodySmbResellerResendWorkspaceInvite} request
   * @param {TeamClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionResellerWorkspaceTeamResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.workspaces.team.resendInvite("3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93", {
   *         email: "email"
   *     })
   */
  resendInvite(
    workspaceId: string,
    request: ElevenLabs.reception.workspaces.BodySmbResellerResendWorkspaceInvite,
    requestOptions?: TeamClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionResellerWorkspaceTeamResponse> {
    return HttpResponsePromise.fromPromise(
      this.__resendInvite(workspaceId, request, requestOptions),
    );
  }
  private async __resendInvite(
    workspaceId: string,
    request: ElevenLabs.reception.workspaces.BodySmbResellerResendWorkspaceInvite,
    requestOptions?: TeamClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionResellerWorkspaceTeamResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.resendInviteConfig, requestOptions);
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
      .setPath('/v1/reception/reseller/workspaces/{workspace_id}/team/invites/resend')
      .setRequestSchema(bodySmbResellerResendWorkspaceInviteRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionResellerWorkspaceTeamResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'workspace_id',
        value: workspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionResellerWorkspaceTeamResponse>(
      _request,
    );
  }

  /**
   * Cancel a pending invite, freeing its seat. Returns the updated team.
   * @param {string} workspaceId - ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.
   * @param {ElevenLabs.reception.workspaces.BodySmbResellerRevokeWorkspaceInvite} request
   * @param {TeamClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionResellerWorkspaceTeamResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.workspaces.team.revokeInvite("3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93", {
   *         email: "email"
   *     })
   */
  revokeInvite(
    workspaceId: string,
    request: ElevenLabs.reception.workspaces.BodySmbResellerRevokeWorkspaceInvite,
    requestOptions?: TeamClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionResellerWorkspaceTeamResponse> {
    return HttpResponsePromise.fromPromise(
      this.__revokeInvite(workspaceId, request, requestOptions),
    );
  }
  private async __revokeInvite(
    workspaceId: string,
    request: ElevenLabs.reception.workspaces.BodySmbResellerRevokeWorkspaceInvite,
    requestOptions?: TeamClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionResellerWorkspaceTeamResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.revokeInviteConfig, requestOptions);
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
      .setPath('/v1/reception/reseller/workspaces/{workspace_id}/team/invites/revoke')
      .setRequestSchema(bodySmbResellerRevokeWorkspaceInviteRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionResellerWorkspaceTeamResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'workspace_id',
        value: workspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionResellerWorkspaceTeamResponse>(
      _request,
    );
  }

  /**
   * Remove a member from the workspace. Their seat goes to a suspended member, if any. Returns the updated team.
   * @param {string} workspaceId - ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.
   * @param {string} userId - User ID of the member to remove
   * @param {TeamClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionResellerWorkspaceTeamResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.workspaces.team.removeMember("3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93", "userId")
   */
  removeMember(
    workspaceId: string,
    userId: string,
    requestOptions?: TeamClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionResellerWorkspaceTeamResponse> {
    return HttpResponsePromise.fromPromise(
      this.__removeMember(workspaceId, userId, requestOptions),
    );
  }
  private async __removeMember(
    workspaceId: string,
    userId: string,
    requestOptions?: TeamClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionResellerWorkspaceTeamResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.removeMemberConfig, requestOptions);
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
      .setPath('/v1/reception/reseller/workspaces/{workspace_id}/team/members/{user_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionResellerWorkspaceTeamResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'workspace_id',
        value: workspaceId,
      })
      .addPathParam({
        key: 'user_id',
        value: userId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionResellerWorkspaceTeamResponse>(
      _request,
    );
  }
}
