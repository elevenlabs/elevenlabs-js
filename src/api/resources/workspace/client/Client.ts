import * as core from '../../../../core';
import type * as ElevenLabs from '../../..';
import { BaseService } from '../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../http/types';
import { RequestBuilder } from '../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../http/serialization/base-serializer';
import { ElevenLabsError } from '../../../../http/errors/throwable-error';
import { HttpResponsePromise, WithRawResponse } from '../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { ElevenLabsEnvironment } from '../../../../http/environment';
import {
  BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost,
  setWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostRequest,
} from '../types/BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost';
import { HttpValidationError } from '../../../types/HttpValidationError';
import { AuditLogsClient } from '../resources/auditLogs/client/Client';
import { AuthConnectionsClient } from '../resources/authConnections/client/Client';
import { GroupsClient } from '../resources/groups/client/Client';
import { MembersClient } from '../resources/members/client/Client';
import { InvitesClient } from '../resources/invites/client/Client';
import { ResourcesClient } from '../resources/resources/client/Client';
import { UsageClient } from '../resources/usage/client/Client';
import { AnalyticsClient } from '../resources/analytics/client/Client';

export declare namespace WorkspaceClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Workspace operations.
 * Provides methods to interact with Workspace-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class WorkspaceClient extends BaseService {
  protected _auditLogs: AuditLogsClient | undefined;
  protected _authConnections: AuthConnectionsClient | undefined;
  protected _groups: GroupsClient | undefined;
  protected _members: MembersClient | undefined;
  protected _invites: InvitesClient | undefined;
  protected _resources: ResourcesClient | undefined;
  protected _usage: UsageClient | undefined;
  protected _analytics: AnalyticsClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get auditLogs(): AuditLogsClient {
    return (this._auditLogs ??= new AuditLogsClient(this._options));
  }

  public get authConnections(): AuthConnectionsClient {
    return (this._authConnections ??= new AuthConnectionsClient(this._options));
  }

  public get groups(): GroupsClient {
    return (this._groups ??= new GroupsClient(this._options));
  }

  public get members(): MembersClient {
    return (this._members ??= new MembersClient(this._options));
  }

  public get invites(): InvitesClient {
    return (this._invites ??= new InvitesClient(this._options));
  }

  public get resources(): ResourcesClient {
    return (this._resources ??= new ResourcesClient(this._options));
  }

  public get usage(): UsageClient {
    return (this._usage ??= new UsageClient(this._options));
  }

  public get analytics(): AnalyticsClient {
    return (this._analytics ??= new AnalyticsClient(this._options));
  }

  protected setThirdPartyDisablingPolicyConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for setThirdPartyDisablingPolicy.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSetThirdPartyDisablingPolicyConfig(config: Partial<BaseClientOptions>): this {
    this.setThirdPartyDisablingPolicyConfig = config;
    return this;
  }

  /**
   * Set the workspace-wide Third-Party Disabling policy. When set, it forces, for every API key in the workspace, whether the holder of a key (potentially a third party who found it) may disable it via the self-disable endpoint or when it leaks publicly — overriding each key's own setting. Pass `true` to allow it for all keys, `false` to forbid it for all keys, or `null` to clear the override so per-key values and the plan default apply again. Workspace admins only.
   * @param {ElevenLabs.BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost} request
   * @param {WorkspaceClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.setThirdPartyDisablingPolicy({})
   */
  setThirdPartyDisablingPolicy(
    request: ElevenLabs.BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost = {},
    requestOptions?: WorkspaceClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(
      this.__setThirdPartyDisablingPolicy(request, requestOptions),
    );
  }
  private async __setThirdPartyDisablingPolicy(
    request: ElevenLabs.BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost = {},
    requestOptions?: WorkspaceClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
    const resolvedConfig = this.getResolvedConfig(
      this.setThirdPartyDisablingPolicyConfig,
      requestOptions,
    );
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'xi-api-key': resolvedConfig.apiKey ?? process.env?.['ELEVENLABS_API_KEY'],
      ...resolvedConfig.headers,
    });
    const _request = await (async () => {
      let _requestBuilder = new RequestBuilder()
        .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
        .setBaseUrl(resolvedBaseUrl)
        .setMethod('POST')
        .setPath('/v1/workspaces/api-keys/third-party-disabling')
        .setRequestSchema(
          setWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostRequest,
        )
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: core.serialization.unknown(),
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([422]);
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<unknown>(_request);
  }
}
