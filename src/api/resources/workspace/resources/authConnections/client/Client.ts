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
  ListAuthConnectionsResponse,
  listAuthConnectionsResponse,
} from '../../../../../types/ListAuthConnectionsResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  CreateAuthConnectionsRequestBody,
  createAuthConnectionsRequestBodyRequest,
} from '../types/CreateAuthConnectionsRequestBody';
import {
  CreateAuthConnectionsResponse,
  createAuthConnectionsResponse,
} from '../types/CreateAuthConnectionsResponse';
import {
  UpdateAuthConnectionsRequestBody,
  updateAuthConnectionsRequestBodyRequest,
} from '../types/UpdateAuthConnectionsRequestBody';
import {
  UpdateAuthConnectionsResponse,
  updateAuthConnectionsResponse,
} from '../types/UpdateAuthConnectionsResponse';

export declare namespace AuthConnectionsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for AuthConnections operations.
 * Provides methods to interact with AuthConnections-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AuthConnectionsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for create.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateConfig(config: Partial<BaseClientOptions>): this {
    this.createConfig = config;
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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Get all auth connections for the workspace
   * @param {AuthConnectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ListAuthConnectionsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.authConnections.list()
   */
  list(
    requestOptions?: AuthConnectionsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ListAuthConnectionsResponse> {
    return HttpResponsePromise.fromPromise(this.__list(requestOptions));
  }
  private async __list(
    requestOptions?: AuthConnectionsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ListAuthConnectionsResponse>> {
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
      .setPath('/v1/workspace/auth-connections')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: listAuthConnectionsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ListAuthConnectionsResponse>(_request);
  }

  /**
   * Create a new OAuth2 auth connection for the workspace
   * @param {ElevenLabs.workspace.CreateAuthConnectionsRequestBody} request
   * @param {AuthConnectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.workspace.CreateAuthConnectionsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.authConnections.create({
   *         name: "name",
   *         provider: "provider",
   *         clientId: "clientId",
   *         tokenUrl: "tokenUrl",
   *         clientSecret: "clientSecret"
   *     })
   */
  create(
    request: ElevenLabs.workspace.CreateAuthConnectionsRequestBody,
    requestOptions?: AuthConnectionsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.workspace.CreateAuthConnectionsResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.workspace.CreateAuthConnectionsRequestBody,
    requestOptions?: AuthConnectionsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.workspace.CreateAuthConnectionsResponse>> {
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
      .setPath('/v1/workspace/auth-connections')
      .setRequestSchema(createAuthConnectionsRequestBodyRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: createAuthConnectionsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.workspace.CreateAuthConnectionsResponse>(
      _request,
    );
  }

  /**
   * Update an auth connection
   * @param {string} authConnectionId -
   * @param {ElevenLabs.workspace.UpdateAuthConnectionsRequestBody} request
   * @param {AuthConnectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.workspace.UpdateAuthConnectionsResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.authConnections.update("authConnectionId", {})
   */
  update(
    authConnectionId: string,
    request: ElevenLabs.workspace.UpdateAuthConnectionsRequestBody,
    requestOptions?: AuthConnectionsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.workspace.UpdateAuthConnectionsResponse> {
    return HttpResponsePromise.fromPromise(
      this.__update(authConnectionId, request, requestOptions),
    );
  }
  private async __update(
    authConnectionId: string,
    request: ElevenLabs.workspace.UpdateAuthConnectionsRequestBody,
    requestOptions?: AuthConnectionsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.workspace.UpdateAuthConnectionsResponse>> {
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
      .setMethod('PATCH')
      .setPath('/v1/workspace/auth-connections/{auth_connection_id}')
      .setRequestSchema(updateAuthConnectionsRequestBodyRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: updateAuthConnectionsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'auth_connection_id',
        value: authConnectionId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.workspace.UpdateAuthConnectionsResponse>(
      _request,
    );
  }

  /**
   * Delete an auth connection
   * @param {string} authConnectionId -
   * @param {AuthConnectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.authConnections.delete("authConnectionId")
   */
  delete(
    authConnectionId: string,
    requestOptions?: AuthConnectionsClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__delete(authConnectionId, requestOptions));
  }
  private async __delete(
    authConnectionId: string,
    requestOptions?: AuthConnectionsClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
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
      .setPath('/v1/workspace/auth-connections/{auth_connection_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'auth_connection_id',
        value: authConnectionId,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }
}
