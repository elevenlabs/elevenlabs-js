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
import { InviteUserRequest, inviteUserRequestRequest } from '../types/InviteUserRequest';
import {
  AddWorkspaceInviteResponseModel,
  addWorkspaceInviteResponseModel,
} from '../../../../../types/AddWorkspaceInviteResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost,
  bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostRequest,
} from '../types/BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost';
import {
  BodyDeleteExistingInvitationV1WorkspaceInvitesDelete,
  bodyDeleteExistingInvitationV1WorkspaceInvitesDeleteRequest,
} from '../types/BodyDeleteExistingInvitationV1WorkspaceInvitesDelete';
import {
  DeleteWorkspaceInviteResponseModel,
  deleteWorkspaceInviteResponseModel,
} from '../../../../../types/DeleteWorkspaceInviteResponseModel';

export declare namespace InvitesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Invites operations.
 * Provides methods to interact with Invites-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class InvitesClient extends BaseService {
  protected createConfig?: Partial<BaseClientOptions>;

  protected createBatchConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for createBatch.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateBatchConfig(config: Partial<BaseClientOptions>): this {
    this.createBatchConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Sends an email invitation to join your workspace to the provided email. If the user doesn't have an account they will be prompted to create one. If the user accepts this invite they will be added as a user to your workspace and your subscription using one of your seats. This endpoint may only be called by workspace members with the WORKSPACE_MEMBERS_INVITE permission. If the user is already in the workspace a 400 error will be returned.
   * @param {ElevenLabs.workspace.InviteUserRequest} request
   * @param {InvitesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddWorkspaceInviteResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.invites.create({
   *         email: "john.doe@testmail.com"
   *     })
   */
  create(
    request: ElevenLabs.workspace.InviteUserRequest,
    requestOptions?: InvitesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddWorkspaceInviteResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.workspace.InviteUserRequest,
    requestOptions?: InvitesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AddWorkspaceInviteResponseModel>> {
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
      .setPath('/v1/workspace/invites/add')
      .setRequestSchema(inviteUserRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: addWorkspaceInviteResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AddWorkspaceInviteResponseModel>(_request);
  }

  /**
   * Sends email invitations to join your workspace to the provided emails. Requires all email addresses to be part of a verified domain. If the users don't have an account they will be prompted to create one. If the users accept these invites they will be added as users to your workspace and your subscription using one of your seats. This endpoint may only be called by workspace members with the WORKSPACE_MEMBERS_INVITE permission.
   * @param {ElevenLabs.workspace.BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost} request
   * @param {InvitesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.AddWorkspaceInviteResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.invites.createBatch({
   *         emails: ["emails"]
   *     })
   */
  createBatch(
    request: ElevenLabs.workspace.BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost,
    requestOptions?: InvitesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.AddWorkspaceInviteResponseModel> {
    return HttpResponsePromise.fromPromise(this.__createBatch(request, requestOptions));
  }
  private async __createBatch(
    request: ElevenLabs.workspace.BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost,
    requestOptions?: InvitesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.AddWorkspaceInviteResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.createBatchConfig, requestOptions);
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
      .setPath('/v1/workspace/invites/add-bulk')
      .setRequestSchema(bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: addWorkspaceInviteResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.AddWorkspaceInviteResponseModel>(_request);
  }

  /**
   * Invalidates an existing email invitation. The invitation will still show up in the inbox it has been delivered to, but activating it to join the workspace won't work. This endpoint may only be called by workspace members with the WORKSPACE_MEMBERS_INVITE permission.
   * @param {ElevenLabs.workspace.BodyDeleteExistingInvitationV1WorkspaceInvitesDelete} request
   * @param {InvitesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DeleteWorkspaceInviteResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.invites.delete({
   *         email: "john.doe@testmail.com"
   *     })
   */
  delete(
    request: ElevenLabs.workspace.BodyDeleteExistingInvitationV1WorkspaceInvitesDelete,
    requestOptions?: InvitesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DeleteWorkspaceInviteResponseModel> {
    return HttpResponsePromise.fromPromise(this.__delete(request, requestOptions));
  }
  private async __delete(
    request: ElevenLabs.workspace.BodyDeleteExistingInvitationV1WorkspaceInvitesDelete,
    requestOptions?: InvitesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DeleteWorkspaceInviteResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.deleteConfig, requestOptions);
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
      .setPath('/v1/workspace/invites')
      .setRequestSchema(bodyDeleteExistingInvitationV1WorkspaceInvitesDeleteRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: deleteWorkspaceInviteResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DeleteWorkspaceInviteResponseModel>(_request);
  }
}
