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
  EnvironmentVariablesListResponse,
  environmentVariablesListResponse,
} from '../../../types/EnvironmentVariablesListResponse';
import { HttpValidationError } from '../../../types/HttpValidationError';
import { ListEnvironmentVariablesRequest } from './requests';
import {
  CreateEnvironmentVariablesRequestBody,
  createEnvironmentVariablesRequestBodyRequest,
} from '../types/CreateEnvironmentVariablesRequestBody';
import {
  EnvironmentVariableResponse,
  environmentVariableResponse,
} from '../../../types/EnvironmentVariableResponse';
import {
  UpdateEnvironmentVariableRequest,
  updateEnvironmentVariableRequestRequest,
} from '../types/UpdateEnvironmentVariableRequest';

export declare namespace EnvironmentVariablesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for EnvironmentVariables operations.
 * Provides methods to interact with EnvironmentVariables-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class EnvironmentVariablesClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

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
   * List all environment variables for the workspace with optional filtering
   * @param {ElevenLabs.ListEnvironmentVariablesRequest} request
   * @param {EnvironmentVariablesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.EnvironmentVariablesListResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.BadRequestError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.environmentVariables.list()
   */
  list(
    request: ElevenLabs.ListEnvironmentVariablesRequest = {},
    requestOptions?: EnvironmentVariablesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.EnvironmentVariablesListResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.ListEnvironmentVariablesRequest = {},
    requestOptions?: EnvironmentVariablesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.EnvironmentVariablesListResponse>> {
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
      .setPath('/v1/convai/environment-variables')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: environmentVariablesListResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 422])
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'label',
        value: request.label,
      })
      .addQueryParam({
        key: 'environment',
        value: request.environment,
      })
      .addQueryParam({
        key: 'type',
        value: request.type,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.EnvironmentVariablesListResponse>(_request);
  }

  /**
   * Create a new environment variable for the workspace
   * @param {ElevenLabs.CreateEnvironmentVariablesRequestBody} request
   * @param {EnvironmentVariablesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.EnvironmentVariableResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.BadRequestError}
   * @throws {@link ElevenLabs.ConflictError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.environmentVariables.create({
   *         type: "string",
   *         label: "label",
   *         values: {
   *             values: "values"
   *         }
   *     })
   */
  create(
    request: ElevenLabs.CreateEnvironmentVariablesRequestBody,
    requestOptions?: EnvironmentVariablesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.EnvironmentVariableResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.CreateEnvironmentVariablesRequestBody,
    requestOptions?: EnvironmentVariablesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.EnvironmentVariableResponse>> {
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
      .setPath('/v1/convai/environment-variables')
      .setRequestSchema(createEnvironmentVariablesRequestBodyRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: environmentVariableResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 409, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.EnvironmentVariableResponse>(_request);
  }

  /**
   * Get a specific environment variable by ID
   * @param {string} envVarId -
   * @param {EnvironmentVariablesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.EnvironmentVariableResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.NotFoundError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.environmentVariables.get("envVarId")
   */
  get(
    envVarId: string,
    requestOptions?: EnvironmentVariablesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.EnvironmentVariableResponse> {
    return HttpResponsePromise.fromPromise(this.__get(envVarId, requestOptions));
  }
  private async __get(
    envVarId: string,
    requestOptions?: EnvironmentVariablesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.EnvironmentVariableResponse>> {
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
      .setPath('/v1/convai/environment-variables/{env_var_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: environmentVariableResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([404, 422])
      .addPathParam({
        key: 'env_var_id',
        value: envVarId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.EnvironmentVariableResponse>(_request);
  }

  /**
   * Replace an environment variable's values. Use null to remove its value for an environment (except production); delete an environment with DELETE /v1/convai/environments/{environment}.
   * @param {string} envVarId -
   * @param {ElevenLabs.UpdateEnvironmentVariableRequest} request
   * @param {EnvironmentVariablesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.EnvironmentVariableResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.BadRequestError}
   * @throws {@link ElevenLabs.NotFoundError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.environmentVariables.update("envVarId", {
   *         values: {
   *             values: "values"
   *         }
   *     })
   */
  update(
    envVarId: string,
    request: ElevenLabs.UpdateEnvironmentVariableRequest,
    requestOptions?: EnvironmentVariablesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.EnvironmentVariableResponse> {
    return HttpResponsePromise.fromPromise(this.__update(envVarId, request, requestOptions));
  }
  private async __update(
    envVarId: string,
    request: ElevenLabs.UpdateEnvironmentVariableRequest,
    requestOptions?: EnvironmentVariablesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.EnvironmentVariableResponse>> {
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
      .setPath('/v1/convai/environment-variables/{env_var_id}')
      .setRequestSchema(updateEnvironmentVariableRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: environmentVariableResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 404, 422])
      .addPathParam({
        key: 'env_var_id',
        value: envVarId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.EnvironmentVariableResponse>(_request);
  }

  /**
   * Delete an environment variable and its values in all environments. The delete is rejected while the latest version of an unarchived agent branch, a tool, an MCP server or the workspace conversation initiation webhook uses the variable. Archived branches and earlier versions are not checked.
   * @param {string} envVarId -
   * @param {EnvironmentVariablesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Environment variable deleted
   *
   * @throws {@link ElevenLabs.NotFoundError}
   * @throws {@link ElevenLabs.ConflictError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.environmentVariables.delete("envVarId")
   */
  delete(
    envVarId: string,
    requestOptions?: EnvironmentVariablesClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__delete(envVarId, requestOptions));
  }
  private async __delete(
    envVarId: string,
    requestOptions?: EnvironmentVariablesClient.RequestOptions,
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
      .setPath('/v1/convai/environment-variables/{env_var_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 204,
      })
      .setDeclaredErrorStatuses([404, 409, 422])
      .addPathParam({
        key: 'env_var_id',
        value: envVarId,
      })
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }
}
