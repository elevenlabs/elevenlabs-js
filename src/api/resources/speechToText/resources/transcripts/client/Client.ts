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
import { GetTranscriptsResponse, getTranscriptsResponse } from '../types/GetTranscriptsResponse';
import { HttpValidationError } from '../../../../../types/HttpValidationError';

export declare namespace TranscriptsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Transcripts operations.
 * Provides methods to interact with Transcripts-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TranscriptsClient extends BaseService {
  protected getConfig?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Retrieve a previously generated transcript by its ID.
   * @param {string} transcriptionId - The unique ID of the transcript to retrieve
   * @param {TranscriptsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.speechToText.GetTranscriptsResponse>} - The transcript data
   *
   * @throws {@link ElevenLabs.UnauthorizedError}
   * @throws {@link ElevenLabs.NotFoundError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.speechToText.transcripts.get("transcriptionId")
   */
  get(
    transcriptionId: string,
    requestOptions?: TranscriptsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.speechToText.GetTranscriptsResponse> {
    return HttpResponsePromise.fromPromise(this.__get(transcriptionId, requestOptions));
  }
  private async __get(
    transcriptionId: string,
    requestOptions?: TranscriptsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.speechToText.GetTranscriptsResponse>> {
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
      .setPath('/v1/speech-to-text/transcripts/{transcription_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getTranscriptsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 404, 422])
      .addPathParam({
        key: 'transcription_id',
        value: transcriptionId,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.speechToText.GetTranscriptsResponse>(
      _request,
    );
  }

  /**
   * Delete a previously generated transcript by its ID.
   * @param {string} transcriptionId - The unique ID of the transcript to delete
   * @param {TranscriptsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<unknown>} - Delete completed successfully.
   *
   * @throws {@link ElevenLabs.UnauthorizedError}
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.speechToText.transcripts.delete("transcriptionId")
   */
  delete(
    transcriptionId: string,
    requestOptions?: TranscriptsClient.RequestOptions,
  ): HttpResponsePromise<unknown> {
    return HttpResponsePromise.fromPromise(this.__delete(transcriptionId, requestOptions));
  }
  private async __delete(
    transcriptionId: string,
    requestOptions?: TranscriptsClient.RequestOptions,
  ): Promise<WithRawResponse<unknown>> {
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
      .setPath('/v1/speech-to-text/transcripts/{transcription_id}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.serialization.unknown(),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 422])
      .addPathParam({
        key: 'transcription_id',
        value: transcriptionId,
      })
      .build();
    return this.client.callWithRawResponse<unknown>(_request);
  }
}
