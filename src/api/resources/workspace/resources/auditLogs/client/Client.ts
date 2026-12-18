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
  WorkspaceAuditLogsPageResponse,
  workspaceAuditLogsPageResponse,
} from '../../../../../types/WorkspaceAuditLogsPageResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { ListAuditLogsRequest } from './requests';

export declare namespace AuditLogsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for AuditLogs operations.
 * Provides methods to interact with AuditLogs-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AuditLogsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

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
   * Returns the audit log for the workspace. Requires enterprise tier and the audit_log_read permission.
   * @param {ElevenLabs.workspace.ListAuditLogsRequest} request
   * @param {AuditLogsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WorkspaceAuditLogsPageResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.auditLogs.list()
   */
  list(
    request: ElevenLabs.workspace.ListAuditLogsRequest = {},
    requestOptions?: AuditLogsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WorkspaceAuditLogsPageResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.workspace.ListAuditLogsRequest = {},
    requestOptions?: AuditLogsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WorkspaceAuditLogsPageResponse>> {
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
      .setPath('/v1/workspace/audit-logs')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: workspaceAuditLogsPageResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'limit',
        value: request.limit,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'time_from_unix_ms',
        value: request.timeFromUnixMs,
      })
      .addQueryParam({
        key: 'time_to_unix_ms',
        value: request.timeToUnixMs,
      })
      .addQueryParam({
        key: 'actor_uid',
        value: request.actorUid,
      })
      .addQueryParam({
        key: 'class_name',
        value: request.className,
      })
      .addQueryParam({
        key: 'activity_name',
        value: request.activityName,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WorkspaceAuditLogsPageResponse>(_request);
  }
}
