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
  TemplateRunListResponse,
  templateRunListResponse,
} from '../../../../../../../types/TemplateRunListResponse';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';
import { ListRunsRequest } from './requests';
import {
  TemplateRunCreateRequest,
  templateRunCreateRequestRequest,
} from '../types/TemplateRunCreateRequest';
import {
  TemplateRunResponse,
  templateRunResponse,
} from '../../../../../../../types/TemplateRunResponse';

export declare namespace RunsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Runs operations.
 * Provides methods to interact with Runs-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class RunsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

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
   * List this template's runs created through this API, newest first.
   * @param {string} templateId - The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.
   * @param {ElevenLabs.flows.templates.ListRunsRequest} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.TemplateRunListResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.flows.templates.runs.list("templateId")
   */
  list(
    templateId: string,
    request: ElevenLabs.flows.templates.ListRunsRequest = {},
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.TemplateRunListResponse> {
    return HttpResponsePromise.fromPromise(this.__list(templateId, request, requestOptions));
  }
  private async __list(
    templateId: string,
    request: ElevenLabs.flows.templates.ListRunsRequest = {},
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.TemplateRunListResponse>> {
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
      .setPath('/v1/flows/templates/{template_id}/runs')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: templateRunListResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'template_id',
        value: templateId,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'version_id',
        value: request.versionId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.TemplateRunListResponse>(_request);
  }

  /**
   * Start a run of a flows template. Pass `version_id` to pin a snapshot, or omit it / pass `latest` to run the latest published version. Set input values under `inputs`, keyed by input port id. The response is the run in its initial state, with every output already listed under its port id in `outputs`. Include `webhook` to receive a `flows_template_run` event carrying the finished run once its `status` is `completed` or `failed`; this is the recommended way to wait. Without one, fetch `GET /v1/flows/templates/{template_id}/runs/{run_id}` at a modest interval until the `status` is terminal.
   * @param {string} templateId - The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.
   * @param {ElevenLabs.flows.templates.TemplateRunCreateRequest} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.TemplateRunResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.flows.templates.runs.create("templateId", {
   *         inputs: {
   *             inputs: "inputs"
   *         }
   *     })
   */
  create(
    templateId: string,
    request: ElevenLabs.flows.templates.TemplateRunCreateRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.TemplateRunResponse> {
    return HttpResponsePromise.fromPromise(this.__create(templateId, request, requestOptions));
  }
  private async __create(
    templateId: string,
    request: ElevenLabs.flows.templates.TemplateRunCreateRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.TemplateRunResponse>> {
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
      .setPath('/v1/flows/templates/{template_id}/runs')
      .setRequestSchema(templateRunCreateRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: templateRunResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'template_id',
        value: templateId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.TemplateRunResponse>(_request);
  }

  /**
   * Retrieve a template run: its `status`, rolled up from its outputs, and each output's own status and download URL once completed.
   * @param {string} templateId - The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.
   * @param {string} runId -
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.TemplateRunResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.flows.templates.runs.get("templateId", "runId")
   */
  get(
    templateId: string,
    runId: string,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.TemplateRunResponse> {
    return HttpResponsePromise.fromPromise(this.__get(templateId, runId, requestOptions));
  }
  private async __get(
    templateId: string,
    runId: string,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.TemplateRunResponse>> {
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
      .setPath('/v1/flows/templates/{template_id}/runs/{run_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: templateRunResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'template_id',
        value: templateId,
      })
      .addPathParam({
        key: 'run_id',
        value: runId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.TemplateRunResponse>(_request);
  }
}
