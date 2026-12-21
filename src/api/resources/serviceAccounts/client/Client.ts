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
  WorkspaceServiceAccountListResponseModel,
  workspaceServiceAccountListResponseModel,
} from '../../../types/WorkspaceServiceAccountListResponseModel';
import { HttpValidationError } from '../../../types/HttpValidationError';
import {
  BodyCreateServiceAccountV1ServiceAccountsPost,
  bodyCreateServiceAccountV1ServiceAccountsPostRequest,
} from '../types/BodyCreateServiceAccountV1ServiceAccountsPost';
import {
  WorkspaceCreateServiceAccountResponseModel,
  workspaceCreateServiceAccountResponseModel,
} from '../../../types/WorkspaceCreateServiceAccountResponseModel';
import { ApiKeysClient } from '../resources/apiKeys/client/Client';

export declare namespace ServiceAccountsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for ServiceAccounts operations.
 * Provides methods to interact with ServiceAccounts-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ServiceAccountsClient extends BaseService {
  protected _apiKeys: ApiKeysClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get apiKeys(): ApiKeysClient {
    return (this._apiKeys ??= new ApiKeysClient(this._options));
  }

  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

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
   * List all service accounts in the workspace
   * @param {ServiceAccountsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WorkspaceServiceAccountListResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.serviceAccounts.list()
   */
  list(
    requestOptions?: ServiceAccountsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WorkspaceServiceAccountListResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(requestOptions));
  }
  private async __list(
    requestOptions?: ServiceAccountsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WorkspaceServiceAccountListResponseModel>> {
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
      .setPath('/v1/service-accounts')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: workspaceServiceAccountListResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WorkspaceServiceAccountListResponseModel>(
      _request,
    );
  }

  /**
   * Create a new service account in the workspace. By default, a workspace can have up to 20 service accounts. Enterprise customers may request an increase to this limit.
   * @param {ElevenLabs.BodyCreateServiceAccountV1ServiceAccountsPost} request
   * @param {ServiceAccountsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WorkspaceCreateServiceAccountResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.serviceAccounts.create({
   *         name: "name"
   *     })
   */
  create(
    request: ElevenLabs.BodyCreateServiceAccountV1ServiceAccountsPost,
    requestOptions?: ServiceAccountsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WorkspaceCreateServiceAccountResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.BodyCreateServiceAccountV1ServiceAccountsPost,
    requestOptions?: ServiceAccountsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WorkspaceCreateServiceAccountResponseModel>> {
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
      .setPath('/v1/service-accounts')
      .setRequestSchema(bodyCreateServiceAccountV1ServiceAccountsPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: workspaceCreateServiceAccountResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WorkspaceCreateServiceAccountResponseModel>(
      _request,
    );
  }
}
