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
  GetWorkspaceSecretsResponseModel,
  getWorkspaceSecretsResponseModel,
} from '../../../../../types/GetWorkspaceSecretsResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { GetDependenciesSecretsRequest, ListSecretsRequest } from './requests';
import {
  PostWorkspaceSecretRequest,
  postWorkspaceSecretRequestRequest,
} from '../types/PostWorkspaceSecretRequest';
import {
  PostWorkspaceSecretResponseModel,
  postWorkspaceSecretResponseModel,
} from '../../../../../types/PostWorkspaceSecretResponseModel';
import {
  ConvAiWorkspaceStoredSecretConfig,
  convAiWorkspaceStoredSecretConfig,
} from '../../../../../types/ConvAiWorkspaceStoredSecretConfig';
import {
  PatchWorkspaceSecretRequest,
  patchWorkspaceSecretRequestRequest,
} from '../types/PatchWorkspaceSecretRequest';
import {
  GetSecretDependenciesResponseModel,
  getSecretDependenciesResponseModel,
} from '../../../../../types/GetSecretDependenciesResponseModel';
import { SecretDependencyResourceType } from '../../../../../types/SecretDependencyResourceType';

export declare namespace SecretsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Secrets operations.
 * Provides methods to interact with Secrets-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SecretsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected getDependenciesConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for get.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetConfig(config: Partial<BaseClientOptions>): this {
    this.getConfig = config;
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
   * Sets method-level configuration for getDependencies.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetDependenciesConfig(config: Partial<BaseClientOptions>): this {
    this.getDependenciesConfig = config;
    return this;
  }

  /**
   * Get all workspace secrets for the user
   * @param {ElevenLabs.agents.ListSecretsRequest} request
   * @param {SecretsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetWorkspaceSecretsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.secrets.list()
   */
  list(
    request: ElevenLabs.agents.ListSecretsRequest = {},
    requestOptions?: SecretsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetWorkspaceSecretsResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.agents.ListSecretsRequest = {},
    requestOptions?: SecretsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetWorkspaceSecretsResponseModel>> {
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
      .setPath('/v1/convai/secrets')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getWorkspaceSecretsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'dependency_limit',
        value: request.dependencyLimit,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'include_dependencies',
        value: request.includeDependencies,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetWorkspaceSecretsResponseModel>(_request);
  }

  /**
   * Create a new secret for the workspace
   * @param {ElevenLabs.agents.PostWorkspaceSecretRequest} request
   * @param {SecretsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.PostWorkspaceSecretResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.secrets.create({
   *         type: "new",
   *         name: "name",
   *         value: "value"
   *     })
   */
  create(
    request: ElevenLabs.agents.PostWorkspaceSecretRequest,
    requestOptions?: SecretsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.PostWorkspaceSecretResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.agents.PostWorkspaceSecretRequest,
    requestOptions?: SecretsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.PostWorkspaceSecretResponseModel>> {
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
      .setPath('/v1/convai/secrets')
      .setRequestSchema(postWorkspaceSecretRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: postWorkspaceSecretResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ ...request, type: 'new' })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.PostWorkspaceSecretResponseModel>(_request);
  }

  /**
   * Get a workspace secret by ID
   * @param {string} secretId -
   * @param {SecretsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ConvAiWorkspaceStoredSecretConfig>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.secrets.get("secretId")
   */
  get(
    secretId: string,
    requestOptions?: SecretsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ConvAiWorkspaceStoredSecretConfig> {
    return HttpResponsePromise.fromPromise(this.__get(secretId, requestOptions));
  }
  private async __get(
    secretId: string,
    requestOptions?: SecretsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ConvAiWorkspaceStoredSecretConfig>> {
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
      .setPath('/v1/convai/secrets/{secret_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: convAiWorkspaceStoredSecretConfig,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'secret_id',
        value: secretId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ConvAiWorkspaceStoredSecretConfig>(_request);
  }

  /**
   * Update an existing secret for the workspace
   * @param {string} secretId -
   * @param {ElevenLabs.agents.PatchWorkspaceSecretRequest} request
   * @param {SecretsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.PostWorkspaceSecretResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.secrets.update("secretId", {
   *         type: "update",
   *         name: "name",
   *         value: "value"
   *     })
   */
  update(
    secretId: string,
    request: ElevenLabs.agents.PatchWorkspaceSecretRequest,
    requestOptions?: SecretsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.PostWorkspaceSecretResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(secretId, request, requestOptions));
  }
  private async __update(
    secretId: string,
    request: ElevenLabs.agents.PatchWorkspaceSecretRequest,
    requestOptions?: SecretsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.PostWorkspaceSecretResponseModel>> {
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
      .setPath('/v1/convai/secrets/{secret_id}')
      .setRequestSchema(patchWorkspaceSecretRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: postWorkspaceSecretResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'secret_id',
        value: secretId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ ...request, type: 'update' })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.PostWorkspaceSecretResponseModel>(_request);
  }

  /**
   * Delete a workspace secret if it's not in use
   * @param {string} secretId -
   * @param {SecretsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.secrets.delete("secretId")
   */
  delete(
    secretId: string,
    requestOptions?: SecretsClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__delete(secretId, requestOptions));
  }
  private async __delete(
    secretId: string,
    requestOptions?: SecretsClient.RequestOptions,
  ): Promise<WithRawResponse<void>> {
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
      .setPath('/v1/convai/secrets/{secret_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 204,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'secret_id',
        value: secretId,
      })
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }

  /**
   * Get paginated list of resources that depend on a specific secret, filtered by resource type.
   * @param {string} secretId -
   * @param {ElevenLabs.SecretDependencyResourceType} resourceType -
   * @param {ElevenLabs.agents.GetDependenciesSecretsRequest} request
   * @param {SecretsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetSecretDependenciesResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.secrets.getDependencies("secretId", "tools")
   */
  getDependencies(
    secretId: string,
    resourceType: ElevenLabs.SecretDependencyResourceType,
    request: ElevenLabs.agents.GetDependenciesSecretsRequest = {},
    requestOptions?: SecretsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetSecretDependenciesResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__getDependencies(secretId, resourceType, request, requestOptions),
    );
  }
  private async __getDependencies(
    secretId: string,
    resourceType: ElevenLabs.SecretDependencyResourceType,
    request: ElevenLabs.agents.GetDependenciesSecretsRequest = {},
    requestOptions?: SecretsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetSecretDependenciesResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.getDependenciesConfig, requestOptions);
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
      .setPath('/v1/convai/secrets/{secret_id}/dependencies/{resource_type}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getSecretDependenciesResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'secret_id',
        value: secretId,
      })
      .addPathParam({
        key: 'resource_type',
        value: resourceType,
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
    return this.client.callWithRawResponse<ElevenLabs.GetSecretDependenciesResponseModel>(_request);
  }
}
