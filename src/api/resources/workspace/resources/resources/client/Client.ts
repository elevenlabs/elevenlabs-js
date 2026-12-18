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
  ResourceMetadataResponseModel,
  resourceMetadataResponseModel,
} from '../../../../../types/ResourceMetadataResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { GetResourcesRequest } from './requests';
import {
  BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost,
  bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRequest,
} from '../types/BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost';
import {
  BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost,
  bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostRequest,
} from '../types/BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost';

export declare namespace ResourcesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Resources operations.
 * Provides methods to interact with Resources-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ResourcesClient extends BaseService {
  protected getConfig?: Partial<BaseClientOptions>;

  protected shareConfig?: Partial<BaseClientOptions>;

  protected unshareConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for share.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setShareConfig(config: Partial<BaseClientOptions>): this {
    this.shareConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for unshare.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUnshareConfig(config: Partial<BaseClientOptions>): this {
    this.unshareConfig = config;
    return this;
  }

  /**
   * Gets the metadata of a resource by ID.
   * @param {string} resourceId - The ID of the target resource.
   * @param {ElevenLabs.workspace.GetResourcesRequest} request
   * @param {ResourcesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ResourceMetadataResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.resources.get("resourceId", {
   *         resourceType: "voice"
   *     })
   */
  get(
    resourceId: string,
    request: ElevenLabs.workspace.GetResourcesRequest,
    requestOptions?: ResourcesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ResourceMetadataResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(resourceId, request, requestOptions));
  }
  private async __get(
    resourceId: string,
    request: ElevenLabs.workspace.GetResourcesRequest,
    requestOptions?: ResourcesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ResourceMetadataResponseModel>> {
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
      .setPath('/v1/workspace/resources/{resource_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: resourceMetadataResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'resource_id',
        value: resourceId,
      })
      .addQueryParam({
        key: 'resource_type',
        value: request.resourceType,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ResourceMetadataResponseModel>(_request);
  }

  /**
   * Grants a role (one of 'admin', 'editor', 'commenter', or 'viewer') on a workspace resource to a user, group, or workspace (service account) API key. This overrides any existing role the target has on the resource. To target a user or service account, pass only the user email; the user must be in your workspace. To target a group, pass only the group id. To target a workspace (service account) API key, pass the api key id; the resource will be shared with the service account associated with that key. You must have admin access to the resource to share it.
   * @param {string} resourceId - The ID of the target resource.
   * @param {ElevenLabs.workspace.BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost} request
   * @param {ResourcesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.resources.share("resourceId", {
   *         role: "admin",
   *         resourceType: "voice"
   *     })
   */
  share(
    resourceId: string,
    request: ElevenLabs.workspace.BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost,
    requestOptions?: ResourcesClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__share(resourceId, request, requestOptions));
  }
  private async __share(
    resourceId: string,
    request: ElevenLabs.workspace.BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost,
    requestOptions?: ResourcesClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
    const resolvedConfig = this.getResolvedConfig(this.shareConfig, requestOptions);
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
      .setPath('/v1/workspace/resources/{resource_id}/share')
      .setRequestSchema(bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'resource_id',
        value: resourceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }

  /**
   * Removes any existing role on a workspace resource from a user, group, or workspace (service account) API key. To target a user or service account, pass only the user email; the user must be in your workspace. To target a group, pass only the group id. To target a workspace (service account) API key, pass the api key id; the resource will be unshared from the service account associated with that key. You must have admin access to the resource to unshare it. You cannot remove permissions from the user who created the resource.
   * @param {string} resourceId - The ID of the target resource.
   * @param {ElevenLabs.workspace.BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost} request
   * @param {ResourcesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.workspace.resources.unshare("resourceId", {
   *         resourceType: "voice"
   *     })
   */
  unshare(
    resourceId: string,
    request: ElevenLabs.workspace.BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost,
    requestOptions?: ResourcesClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__unshare(resourceId, request, requestOptions));
  }
  private async __unshare(
    resourceId: string,
    request: ElevenLabs.workspace.BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost,
    requestOptions?: ResourcesClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
    const resolvedConfig = this.getResolvedConfig(this.unshareConfig, requestOptions);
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
      .setPath('/v1/workspace/resources/{resource_id}/unshare')
      .setRequestSchema(
        bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostRequest,
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'resource_id',
        value: resourceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }
}
