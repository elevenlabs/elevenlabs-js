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
  WorkspaceWebhookListResponseModel,
  workspaceWebhookListResponseModel,
} from '../../../types/WorkspaceWebhookListResponseModel';
import { HttpValidationError } from '../../../types/HttpValidationError';
import { ListWebhooksRequest } from './requests';
import {
  BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost,
  bodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostRequest,
} from '../types/BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost';
import {
  WorkspaceCreateWebhookResponseModel,
  workspaceCreateWebhookResponseModel,
} from '../../../types/WorkspaceCreateWebhookResponseModel';
import {
  BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch,
  bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchRequest,
} from '../types/BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch';
import {
  PatchWorkspaceWebhookResponseModel,
  patchWorkspaceWebhookResponseModel,
} from '../../../types/PatchWorkspaceWebhookResponseModel';
import {
  DeleteWorkspaceWebhookResponseModel,
  deleteWorkspaceWebhookResponseModel,
} from '../../../types/DeleteWorkspaceWebhookResponseModel';
import {
  BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost,
  bodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPostRequest,
} from '../types/BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost';
import {
  WebhookSendResultResponseModel,
  webhookSendResultResponseModel,
} from '../../../types/WebhookSendResultResponseModel';

export declare namespace WebhooksClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Webhooks operations.
 * Provides methods to interact with Webhooks-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class WebhooksClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected testConfig?: Partial<BaseClientOptions>;

  protected redeliverConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for test.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setTestConfig(config: Partial<BaseClientOptions>): this {
    this.testConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for redeliver.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRedeliverConfig(config: Partial<BaseClientOptions>): this {
    this.redeliverConfig = config;
    return this;
  }

  /**
   * List all webhooks for a workspace
   * @param {ElevenLabs.ListWebhooksRequest} request
   * @param {WebhooksClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WorkspaceWebhookListResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.webhooks.list()
   */
  list(
    request: ElevenLabs.ListWebhooksRequest = {},
    requestOptions?: WebhooksClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WorkspaceWebhookListResponseModel> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.ListWebhooksRequest = {},
    requestOptions?: WebhooksClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WorkspaceWebhookListResponseModel>> {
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
      .setPath('/v1/workspace/webhooks')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: workspaceWebhookListResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'include_usages',
        value: request.includeUsages,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WorkspaceWebhookListResponseModel>(_request);
  }

  /**
   * Create a new webhook for the workspace with the specified authentication type.
   * @param {ElevenLabs.BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost} request
   * @param {WebhooksClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WorkspaceCreateWebhookResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.webhooks.create({
   *         settings: {
   *             authType: "hmac",
   *             name: "name",
   *             webhookUrl: "webhookUrl"
   *         }
   *     })
   */
  create(
    request: ElevenLabs.BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost,
    requestOptions?: WebhooksClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WorkspaceCreateWebhookResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: ElevenLabs.BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost,
    requestOptions?: WebhooksClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WorkspaceCreateWebhookResponseModel>> {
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
      .setPath('/v1/workspace/webhooks')
      .setRequestSchema(bodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: workspaceCreateWebhookResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WorkspaceCreateWebhookResponseModel>(
      _request,
    );
  }

  /**
   * Update the specified workspace webhook
   * @param {string} webhookId - The unique ID for the webhook
   * @param {ElevenLabs.BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch} request
   * @param {WebhooksClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.PatchWorkspaceWebhookResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.webhooks.update("G007vmtq9uWYl7SUW9zGS8GZZa1K", {
   *         isDisabled: true,
   *         name: "My Callback Webhook"
   *     })
   */
  update(
    webhookId: string,
    request: ElevenLabs.BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch,
    requestOptions?: WebhooksClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.PatchWorkspaceWebhookResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(webhookId, request, requestOptions));
  }
  private async __update(
    webhookId: string,
    request: ElevenLabs.BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch,
    requestOptions?: WebhooksClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.PatchWorkspaceWebhookResponseModel>> {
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
      .setPath('/v1/workspace/webhooks/{webhook_id}')
      .setRequestSchema(bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: patchWorkspaceWebhookResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'webhook_id',
        value: webhookId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.PatchWorkspaceWebhookResponseModel>(_request);
  }

  /**
   * Delete the specified workspace webhook
   * @param {string} webhookId - The unique ID for the webhook
   * @param {WebhooksClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DeleteWorkspaceWebhookResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.webhooks.delete("G007vmtq9uWYl7SUW9zGS8GZZa1K")
   */
  delete(
    webhookId: string,
    requestOptions?: WebhooksClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DeleteWorkspaceWebhookResponseModel> {
    return HttpResponsePromise.fromPromise(this.__delete(webhookId, requestOptions));
  }
  private async __delete(
    webhookId: string,
    requestOptions?: WebhooksClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DeleteWorkspaceWebhookResponseModel>> {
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
      .setPath('/v1/workspace/webhooks/{webhook_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: deleteWorkspaceWebhookResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'webhook_id',
        value: webhookId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DeleteWorkspaceWebhookResponseModel>(
      _request,
    );
  }

  /**
   * Sends a sample event of the given type to the webhook once and returns the endpoint's status code, response time, content type and response size. Test events are signed like real ones, are never retried, and share a limit of 10 per webhook per minute with redeliveries.
   * @param {string} webhookId - The ID of the webhook.
   * @param {ElevenLabs.BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost} request
   * @param {WebhooksClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WebhookSendResultResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.webhooks.test("webhookId", {
   *         webhookType: "project_conversion_status"
   *     })
   */
  test(
    webhookId: string,
    request: ElevenLabs.BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost,
    requestOptions?: WebhooksClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WebhookSendResultResponseModel> {
    return HttpResponsePromise.fromPromise(this.__test(webhookId, request, requestOptions));
  }
  private async __test(
    webhookId: string,
    request: ElevenLabs.BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost,
    requestOptions?: WebhooksClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WebhookSendResultResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.testConfig, requestOptions);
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
      .setPath('/v1/workspace/webhooks/{webhook_id}/test')
      .setRequestSchema(bodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPostRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: webhookSendResultResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'webhook_id',
        value: webhookId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WebhookSendResultResponseModel>(_request);
  }

  /**
   * Sends a stored delivery again, once, with the same delivery ID, a new signature and an ElevenLabs-Webhook-Redelivery header. A retry that is already scheduled is still sent. Redelivering needs permission to manage webhooks and a web session, and the delivery's payload must be stored. Redeliveries and test events share a limit of 10 per webhook per minute.
   * @param {string} webhookId - The ID of the webhook.
   * @param {string} deliveryId - The ID of the delivery to send again.
   * @param {WebhooksClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.WebhookSendResultResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.webhooks.redeliver("webhookId", "deliveryId")
   */
  redeliver(
    webhookId: string,
    deliveryId: string,
    requestOptions?: WebhooksClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.WebhookSendResultResponseModel> {
    return HttpResponsePromise.fromPromise(this.__redeliver(webhookId, deliveryId, requestOptions));
  }
  private async __redeliver(
    webhookId: string,
    deliveryId: string,
    requestOptions?: WebhooksClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.WebhookSendResultResponseModel>> {
    const resolvedConfig = this.getResolvedConfig(this.redeliverConfig, requestOptions);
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
      .setPath('/v1/workspace/webhooks/{webhook_id}/deliveries/{delivery_id}/redeliver')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: webhookSendResultResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'webhook_id',
        value: webhookId,
      })
      .addPathParam({
        key: 'delivery_id',
        value: deliveryId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.WebhookSendResultResponseModel>(_request);
  }
}
