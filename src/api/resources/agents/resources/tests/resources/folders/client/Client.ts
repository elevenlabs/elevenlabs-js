import * as core from '../../../../../../../../core';
import type * as ElevenLabs from '../../../../../../..';
import { BaseService } from '../../../../../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../../../../../http/types';
import { RequestBuilder } from '../../../../../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../../../../../http/serialization/base-serializer';
import { ElevenLabsError } from '../../../../../../../../http/errors/throwable-error';
import {
  HttpResponsePromise,
  WithRawResponse,
} from '../../../../../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../../../../../http/utils/supplier';
import { ElevenLabsEnvironment } from '../../../../../../../../http/environment';
import {
  BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost,
  bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostRequest,
} from '../types/BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost';
import {
  CreateAgentTestFolderResponseModel,
  createAgentTestFolderResponseModel,
} from '../../../../../../../types/CreateAgentTestFolderResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import {
  GetAgentTestFolderResponseModel,
  getAgentTestFolderResponseModel,
} from '../../../../../../../types/GetAgentTestFolderResponseModel';
import {
  BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch,
  bodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatchRequest,
} from '../types/BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch';
import { DeleteFoldersRequest } from './requests';

export declare namespace FoldersClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Folders operations.
 * Provides methods to interact with Folders-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class FoldersClient extends BaseService {
  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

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
   * Creates a folder for organizing agent tests.
   * @param {ElevenLabs.agents.tests.BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost} request
   * @param {FoldersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CreateAgentTestFolderResponseModel>} - Folder successfully created
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tests.folders.create({
   *         name: "name"
   *     })
   */
  create(
    request: ElevenLabs.agents.tests.BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost,
    requestOptions?: FoldersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CreateAgentTestFolderResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.agents.tests.BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost,
    requestOptions?: FoldersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CreateAgentTestFolderResponseModel>> {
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
      .setPath('/v1/convai/agent-testing/folders')
      .setRequestSchema(bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: createAgentTestFolderResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CreateAgentTestFolderResponseModel>(_request);
  }

  /**
   * Gets an agent test folder by ID, including its folder path.
   * @param {string} folderId - The folder ID.
   * @param {FoldersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetAgentTestFolderResponseModel>} - Folder details retrieved successfully
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tests.folders.get("tfld_7301khxdkycse5f88fzjdtrterzm")
   */
  get(
    folderId: string,
    requestOptions?: FoldersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetAgentTestFolderResponseModel> {
    return HttpResponsePromise.fromPromise(this.__get(folderId, requestOptions));
  }
  private async __get(
    folderId: string,
    requestOptions?: FoldersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetAgentTestFolderResponseModel>> {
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
      .setPath('/v1/convai/agent-testing/folders/{folder_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getAgentTestFolderResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'folder_id',
        value: folderId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetAgentTestFolderResponseModel>(_request);
  }

  /**
   * Updates an agent test folder. Currently only supports updating the folder name.
   * @param {string} folderId - The folder ID.
   * @param {ElevenLabs.agents.tests.BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch} request
   * @param {FoldersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.GetAgentTestFolderResponseModel>} - Folder successfully updated
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tests.folders.update("tfld_7301khxdkycse5f88fzjdtrterzm", {
   *         name: "name"
   *     })
   */
  update(
    folderId: string,
    request: ElevenLabs.agents.tests.BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch,
    requestOptions?: FoldersClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.GetAgentTestFolderResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(folderId, request, requestOptions));
  }
  private async __update(
    folderId: string,
    request: ElevenLabs.agents.tests.BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch,
    requestOptions?: FoldersClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.GetAgentTestFolderResponseModel>> {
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
      .setPath('/v1/convai/agent-testing/folders/{folder_id}')
      .setRequestSchema(bodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatchRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getAgentTestFolderResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'folder_id',
        value: folderId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.GetAgentTestFolderResponseModel>(_request);
  }

  /**
   * Deletes an agent test folder by ID. Use force=true to delete a non-empty folder and all its contents.
   * @param {string} folderId - The folder ID.
   * @param {ElevenLabs.agents.tests.DeleteFoldersRequest} request
   * @param {FoldersClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<void>} - Folder successfully deleted
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.agents.tests.folders.delete("tfld_7301khxdkycse5f88fzjdtrterzm")
   */
  delete(
    folderId: string,
    request: ElevenLabs.agents.tests.DeleteFoldersRequest = {},
    requestOptions?: FoldersClient.RequestOptions,
  ): HttpResponsePromise<void> {
    return HttpResponsePromise.fromPromise(this.__delete(folderId, request, requestOptions));
  }
  private async __delete(
    folderId: string,
    request: ElevenLabs.agents.tests.DeleteFoldersRequest = {},
    requestOptions?: FoldersClient.RequestOptions,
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
      .setPath('/v1/convai/agent-testing/folders/{folder_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.never() as unknown as core.serialization.Schema<any, any>,
        contentType: ContentType.NoContent,
        status: 204,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'folder_id',
        value: folderId,
      })
      .addQueryParam({
        key: 'force',
        value: request.force,
      })
      .build();
    return this.client.callWithRawResponse<void>(_request);
  }
}
