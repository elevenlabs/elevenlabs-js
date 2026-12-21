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
  TemplateListResponse,
  templateListResponse,
} from '../../../../../types/TemplateListResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { GetTemplatesRequest, ListTemplatesRequest } from './requests';
import { TemplateSummary, templateSummary } from '../../../../../types/TemplateSummary';
import { RunsClient } from '../resources/runs/client/Client';

export declare namespace TemplatesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Templates operations.
 * Provides methods to interact with Templates-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TemplatesClient extends BaseService {
  protected _runs: RunsClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get runs(): RunsClient {
    return (this._runs ??= new RunsClient(this._options));
  }

  protected listConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for get.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetConfig(config: Partial<BaseClientOptions>): this {
    this.getConfig = config;
    return this;
  }

  /**
   * List the published flows templates in your workspace, together with each runnable version's inputs and outputs. Use the ids here as `template_id` / `version_id` on `POST /v1/flows/templates/{template_id}/runs`. Versions built on models that are not available to you through the API are left out, so `versions` is empty when none of a template's published versions is runnable through this API. Templates shared with you by link, or published to Explore from another workspace, are not listed but can still be fetched and run by `template_id`.
   * @param {ElevenLabs.flows.ListTemplatesRequest} request
   * @param {TemplatesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.TemplateListResponse>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.flows.templates.list()
   */
  list(
    request: ElevenLabs.flows.ListTemplatesRequest = {},
    requestOptions?: TemplatesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.TemplateListResponse> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: ElevenLabs.flows.ListTemplatesRequest = {},
    requestOptions?: TemplatesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.TemplateListResponse>> {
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
      .setPath('/v1/flows/templates')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: templateListResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'page_size',
        value: request.pageSize,
      })
      .addQueryParam({
        key: 'versions_per_template',
        value: request.versionsPerTemplate,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.TemplateListResponse>(_request);
  }

  /**
   * Retrieve one flows template, together with each runnable version's inputs and outputs. `versions` is empty when no published version is runnable through this API. Works for any template you can open, including templates shared with you by link or published to Explore from another workspace, which `GET /v1/flows/templates` does not list.
   * @param {string} templateId - The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.
   * @param {ElevenLabs.flows.GetTemplatesRequest} request
   * @param {TemplatesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.TemplateSummary>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.flows.templates.get("templateId")
   */
  get(
    templateId: string,
    request: ElevenLabs.flows.GetTemplatesRequest = {},
    requestOptions?: TemplatesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.TemplateSummary> {
    return HttpResponsePromise.fromPromise(this.__get(templateId, request, requestOptions));
  }
  private async __get(
    templateId: string,
    request: ElevenLabs.flows.GetTemplatesRequest = {},
    requestOptions?: TemplatesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.TemplateSummary>> {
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
      .setPath('/v1/flows/templates/{template_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: templateSummary,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'template_id',
        value: templateId,
      })
      .addQueryParam({
        key: 'versions_per_template',
        value: request.versionsPerTemplate,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.TemplateSummary>(_request);
  }
}
