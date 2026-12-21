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
  BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost,
  bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostRequest,
} from '../types/BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost';
import {
  EditProjectResponseModel,
  editProjectResponseModel,
} from '../../../../../../../types/EditProjectResponseModel';
import { HttpValidationError } from '../../../../../../../types/HttpValidationError';

export declare namespace ContentClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Content operations.
 * Provides methods to interact with Content-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ContentClient extends BaseService {
  protected updateConfig?: Partial<BaseClientOptions>;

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
   * Updates Studio project content.
   * @param {string} projectId - The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.
   * @param {ElevenLabs.studio.projects.BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost} request
   * @param {ContentClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.EditProjectResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.studio.projects.content.update("21m00Tcm4TlvDq8ikWAM", {})
   */
  update(
    projectId: string,
    request?: ElevenLabs.studio.projects.BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost,
    requestOptions?: ContentClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.EditProjectResponseModel> {
    return HttpResponsePromise.fromPromise(this.__update(projectId, request, requestOptions));
  }
  private async __update(
    projectId: string,
    request?: ElevenLabs.studio.projects.BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost,
    requestOptions?: ContentClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.EditProjectResponseModel>> {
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
        .setMethod('POST')
        .setPath('/v1/studio/projects/{project_id}/content')
        .setRequestSchema(bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostRequest)
        .setRequestContentType(ContentType.MultipartFormData)
        .addResponse({
          schema: editProjectResponseModel,
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([422])
        .addPathParam({
          key: 'project_id',
          value: projectId,
        });
      if (request !== undefined) {
        _requestBuilder = _requestBuilder.addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<ElevenLabs.EditProjectResponseModel>(_request);
  }
}
