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
  WorkspaceApiKeyListResponseModel,
  workspaceApiKeyListResponseModel,
} from '../../../../../types/WorkspaceApiKeyListResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost,
  createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostRequest,
} from '../types/BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost';
import {
  WorkspaceCreateApiKeyResponseModel,
  workspaceCreateApiKeyResponseModel,
} from '../../../../../types/WorkspaceCreateApiKeyResponseModel';
import {
  BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatch,
  accountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchRequest,
} from '../types/BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatch';

export declare namespace ApiKeysClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for ApiKeys operations.
 * Provides methods to interact with ApiKeys-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ApiKeysClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected disableConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for disable.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDisableConfig(config: Partial<BaseClientOptions>): this {
    this.disableConfig = config;
    return this;
  }

  /**
   * Get all API keys for a service account
   * @param {string} serviceAccountUserId -
   * @param {ApiKeysClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WorkspaceApiKeyListResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.serviceAccounts.apiKeys.list("serviceAccountUserId")
   */
  list(
    serviceAccountUserId: string,
    requestOptions?: ApiKeysClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WorkspaceApiKeyListResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(serviceAccountUserId, requestOptions));
  }
  private async __list(
    serviceAccountUserId: string,
    requestOptions?: ApiKeysClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WorkspaceApiKeyListResponseModel>> {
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
      .setPath('/v1/service-accounts/{service_account_user_id}/api-keys')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: workspaceApiKeyListResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'service_account_user_id',
        value: serviceAccountUserId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WorkspaceApiKeyListResponseModel>(_request);
  }

  /**
   * Create a new API key for a service account
   * @param {string} serviceAccountUserId -
   * @param {ElevenLabs.serviceAccounts.BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost} request
   * @param {ApiKeysClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WorkspaceCreateApiKeyResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.serviceAccounts.apiKeys.create("serviceAccountUserId", {
   *         name: "name",
   *         permissions: ["text_to_speech"]
   *     })
   */
  create(
    serviceAccountUserId: string,
    request: ElevenLabs.serviceAccounts.BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost,
    requestOptions?: ApiKeysClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WorkspaceCreateApiKeyResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__create(serviceAccountUserId, request, requestOptions),
    );
  }
  private async __create(
    serviceAccountUserId: string,
    request: ElevenLabs.serviceAccounts.BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost,
    requestOptions?: ApiKeysClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WorkspaceCreateApiKeyResponseModel>> {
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
      .setPath('/v1/service-accounts/{service_account_user_id}/api-keys')
      .setRequestSchema(
        createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostRequest,
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: workspaceCreateApiKeyResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'service_account_user_id',
        value: serviceAccountUserId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WorkspaceCreateApiKeyResponseModel>(_request);
  }

  /**
   * Update an existing API key for a service account
   * @param {string} serviceAccountUserId -
   * @param {string} apiKeyId -
   * @param {ElevenLabs.serviceAccounts.BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatch} request
   * @param {ApiKeysClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.serviceAccounts.apiKeys.update("serviceAccountUserId", "apiKeyId", {})
   */
  update(
    serviceAccountUserId: string,
    apiKeyId: string,
    request: ElevenLabs.serviceAccounts.BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatch = {},
    requestOptions?: ApiKeysClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(
      this.__update(serviceAccountUserId, apiKeyId, request, requestOptions),
    );
  }
  private async __update(
    serviceAccountUserId: string,
    apiKeyId: string,
    request: ElevenLabs.serviceAccounts.BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatch = {},
    requestOptions?: ApiKeysClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
    const resolvedConfig = this.getResolvedConfig(this.updateConfig, requestOptions);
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
        .setMethod('PATCH')
        .setPath('/v1/service-accounts/{service_account_user_id}/api-keys/{api_key_id}')
        .setRequestSchema(
          accountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchRequest,
        )
        .setRequestContentType(ContentType.Json)
        .addResponse({
          schema: core.serialization.unknown(),
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([422])
        .addPathParam({
          key: 'service_account_user_id',
          value: serviceAccountUserId,
        })
        .addPathParam({
          key: 'api_key_id',
          value: apiKeyId,
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<unknown>(_request);
  }

  /**
   * Delete an existing API key for a service account
   * @param {string} serviceAccountUserId -
   * @param {string} apiKeyId -
   * @param {ApiKeysClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.serviceAccounts.apiKeys.delete("serviceAccountUserId", "apiKeyId")
   */
  delete(
    serviceAccountUserId: string,
    apiKeyId: string,
    requestOptions?: ApiKeysClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(
      this.__delete(serviceAccountUserId, apiKeyId, requestOptions),
    );
  }
  private async __delete(
    serviceAccountUserId: string,
    apiKeyId: string,
    requestOptions?: ApiKeysClient.RequestOptions,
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
      .setPath('/v1/service-accounts/{service_account_user_id}/api-keys/{api_key_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'service_account_user_id',
        value: serviceAccountUserId,
      })
      .addPathParam({
        key: 'api_key_id',
        value: apiKeyId,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }

  /**
   * Disable an existing API key for a service account without changing its other settings. This stays available after a workspace downgrades off a plan that includes service accounts. Turning the key back on still requires that plan.
   * @param {string} serviceAccountUserId -
   * @param {string} apiKeyId -
   * @param {ApiKeysClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.serviceAccounts.apiKeys.disable("serviceAccountUserId", "apiKeyId")
   */
  disable(
    serviceAccountUserId: string,
    apiKeyId: string,
    requestOptions?: ApiKeysClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(
      this.__disable(serviceAccountUserId, apiKeyId, requestOptions),
    );
  }
  private async __disable(
    serviceAccountUserId: string,
    apiKeyId: string,
    requestOptions?: ApiKeysClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
    const resolvedConfig = this.getResolvedConfig(this.disableConfig, requestOptions);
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
      .setPath('/v1/service-accounts/{service_account_user_id}/api-keys/{api_key_id}/disable')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'service_account_user_id',
        value: serviceAccountUserId,
      })
      .addPathParam({
        key: 'api_key_id',
        value: apiKeyId,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }
}
