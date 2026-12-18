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
  BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost,
  pronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPostRequest,
} from '../types/BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost';
import {
  CreatePronunciationDictionaryResponseModel,
  createPronunciationDictionaryResponseModel,
} from '../../../../../../../types/CreatePronunciationDictionaryResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';

export declare namespace PronunciationDictionariesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for PronunciationDictionaries operations.
 * Provides methods to interact with PronunciationDictionaries-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class PronunciationDictionariesClient extends BaseService {
  protected createConfig?: Partial<BaseClientOptions>;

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
   * Create a set of pronunciation dictionaries acting on a project. This will automatically mark text within this project as requiring reconverting where the new dictionary would apply or the old one no longer does.
   * @param {string} projectId - The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.
   * @param {ElevenLabs.studio.projects.BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost} request
   * @param {PronunciationDictionariesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.CreatePronunciationDictionaryResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.pronunciationDictionaries.create("21m00Tcm4TlvDq8ikWAM", {
   *         pronunciationDictionaryLocators: [{
   *             pronunciationDictionaryId: "pronunciationDictionaryId"
   *         }]
   *     })
   */
  create(
    projectId: string,
    request: ElevenLabs.studio.projects.BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost,
    requestOptions?: PronunciationDictionariesClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.CreatePronunciationDictionaryResponseModel> {
    return HttpResponsePromise.fromPromise(this.__create(projectId, request, requestOptions));
  }
  private async __create(
    projectId: string,
    request: ElevenLabs.studio.projects.BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost,
    requestOptions?: PronunciationDictionariesClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.CreatePronunciationDictionaryResponseModel>> {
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
      .setPath('/v1/studio/projects/{project_id}/pronunciation-dictionaries')
      .setRequestSchema(
        pronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPostRequest,
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: createPronunciationDictionaryResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'project_id',
        value: projectId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<ElevenLabs.CreatePronunciationDictionaryResponseModel>(
      _request,
    );
  }
}
