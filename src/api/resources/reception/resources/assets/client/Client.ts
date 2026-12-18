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
  ReceptionAssetResource,
  receptionAssetResource,
} from '../../../../../types/ReceptionAssetResource';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import {
  DeleteAssetsRequest,
  GetAssetsRequest,
  ListAssetsRequest,
  ReceptionCreateAssetRequest,
  ReceptionUpdateAssetRequestPatch,
} from './requests';
import { receptionCreateAssetRequestRequest } from '../types/ReceptionCreateAssetRequest';
import { receptionUpdateAssetRequestPatchRequest } from '../types/ReceptionUpdateAssetRequestPatch';

export declare namespace AssetsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Assets operations.
 * Provides methods to interact with Assets-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AssetsClient extends BaseService {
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
   * List the workspace's bookable assets, such as rooms or equipment.
   * @param {ElevenLabs.reception.ListAssetsRequest} request
   * @param {AssetsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionAssetResource[]>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.assets.list({
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  list(
    request: ElevenLabs.reception.ListAssetsRequest,
    requestOptions?: AssetsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionAssetResource[]> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.reception.ListAssetsRequest,
    requestOptions?: AssetsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionAssetResource[]>> {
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
      .setPath('/v1/reception/assets')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.list(receptionAssetResource),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionAssetResource[]>(_request);
  }

  /**
   * Create a bookable asset, such as a room or a piece of equipment.
   * @param {ElevenLabs.reception.ReceptionCreateAssetRequest} request
   * @param {AssetsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionAssetResource>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.assets.create({
   *         xiWorkspaceId: "xiWorkspaceId",
   *         name: "name"
   *     })
   */
  create(
    request: ElevenLabs.reception.ReceptionCreateAssetRequest,
    requestOptions?: AssetsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionAssetResource> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.reception.ReceptionCreateAssetRequest,
    requestOptions?: AssetsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionAssetResource>> {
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
      .setPath('/v1/reception/assets')
      .setRequestSchema(receptionCreateAssetRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionAssetResource,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        groups: request.groups,
        ungroupedRank: request.ungroupedRank,
        name: request.name,
        description: request.description,
        isActive: request.isActive,
        availableHours: request.availableHours,
        photoUrl: request.photoUrl,
        locationId: request.locationId,
        customerFacingName: request.customerFacingName,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionAssetResource>(_request);
  }

  /**
   * Get an asset by ID.
   * @param {string} assetId - ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.
   * @param {ElevenLabs.reception.GetAssetsRequest} request
   * @param {AssetsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionAssetResource>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.assets.get("asset_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  get(
    assetId: string,
    request: ElevenLabs.reception.GetAssetsRequest,
    requestOptions?: AssetsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionAssetResource> {
    return HttpResponsePromise.fromPromise(this.__get(assetId, request, requestOptions));
  }
  private async __get(
    assetId: string,
    request: ElevenLabs.reception.GetAssetsRequest,
    requestOptions?: AssetsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionAssetResource>> {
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
      .setPath('/v1/reception/assets/{asset_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionAssetResource,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'asset_id',
        value: assetId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionAssetResource>(_request);
  }

  /**
   * Update an asset. Only the fields sent are changed.
   * @param {string} assetId - ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.
   * @param {ElevenLabs.reception.ReceptionUpdateAssetRequestPatch} request
   * @param {AssetsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.ReceptionAssetResource>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.assets.update("asset_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  update(
    assetId: string,
    request: ElevenLabs.reception.ReceptionUpdateAssetRequestPatch,
    requestOptions?: AssetsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.ReceptionAssetResource> {
    return HttpResponsePromise.fromPromise(this.__update(assetId, request, requestOptions));
  }
  private async __update(
    assetId: string,
    request: ElevenLabs.reception.ReceptionUpdateAssetRequestPatch,
    requestOptions?: AssetsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.ReceptionAssetResource>> {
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
      .setMethod('PUT')
      .setPath('/v1/reception/assets/{asset_id}')
      .setRequestSchema(receptionUpdateAssetRequestPatchRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: receptionAssetResource,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'asset_id',
        value: assetId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        groups: request.groups,
        ungroupedRank: request.ungroupedRank,
        name: request.name,
        description: request.description,
        isActive: request.isActive,
        availableHours: request.availableHours,
        photoUrl: request.photoUrl,
        locationId: request.locationId,
        customerFacingName: request.customerFacingName,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.ReceptionAssetResource>(_request);
  }

  /**
   * Delete an asset.
   * @param {string} assetId - ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.
   * @param {ElevenLabs.reception.DeleteAssetsRequest} request
   * @param {AssetsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Record<string, string>>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.reception.assets.delete("asset_4801jx8k3m5n7p9q2r4s6t8v0w2y", {
   *         xiWorkspaceId: "xiWorkspaceId"
   *     })
   */
  delete(
    assetId: string,
    request: ElevenLabs.reception.DeleteAssetsRequest,
    requestOptions?: AssetsClient.RequestOptions,
  ): HttpResponsePromise<Record<string, string>> {
    return HttpResponsePromise.fromPromise(this.__delete(assetId, request, requestOptions));
  }
  private async __delete(
    assetId: string,
    request: ElevenLabs.reception.DeleteAssetsRequest,
    requestOptions?: AssetsClient.RequestOptions,
  ): Promise<WithRawResponse<Record<string, string>>> {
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
      .setPath('/v1/reception/assets/{asset_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.record(core.serialization.string(), core.serialization.string()),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'asset_id',
        value: assetId,
      })
      .addHeaderParam({
        key: 'xi-workspace-id',
        value: request.xiWorkspaceId,
      })
      .build();
    return this.client.callWithRawResponse<Record<string, string>>(_request);
  }
}
