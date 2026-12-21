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
  DubbingTranscriptsResponseModel,
  dubbingTranscriptsResponseModel,
} from '../../../../../types/DubbingTranscriptsResponseModel';
import { HttpValidationError } from '../../../../../types/HttpValidationError';
import { GetTranscriptsRequestFormatType } from '../types/GetTranscriptsRequestFormatType';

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
   * Fetch the transcript for one of the languages in a dub.
   * @param {string} dubbingId - ID of the dubbing project.
   * @param {string} languageCode - ISO-693 language code to retrieve the transcript for. Use 'source' to fetch the transcript of the original media.
   * @param {ElevenLabs.dubbing.GetTranscriptsRequestFormatType} formatType - Format to return transcript in. For subtitles use either 'srt' or 'webvtt', and for a full transcript use 'json'. The 'json' format is not yet supported for Dubbing Studio.
   * @param {TranscriptsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<ElevenLabs.DubbingTranscriptsResponseModel>} - Successful Response
   *
   * @throws {@link ElevenLabs.UnprocessableEntityError}
   * @throws {@link errors.ElevenLabsError}
   * @throws {@link errors.ElevenLabsTimeoutError}
   *
   * @example
   *     await client.dubbing.transcripts.get("dubbingId", "source", "srt")
   */
  get(
    dubbingId: string,
    languageCode: string,
    formatType: ElevenLabs.dubbing.GetTranscriptsRequestFormatType,
    requestOptions?: TranscriptsClient.RequestOptions,
  ): HttpResponsePromise<ElevenLabs.DubbingTranscriptsResponseModel> {
    return HttpResponsePromise.fromPromise(
      this.__get(dubbingId, languageCode, formatType, requestOptions),
    );
  }
  private async __get(
    dubbingId: string,
    languageCode: string,
    formatType: ElevenLabs.dubbing.GetTranscriptsRequestFormatType,
    requestOptions?: TranscriptsClient.RequestOptions,
  ): Promise<WithRawResponse<ElevenLabs.DubbingTranscriptsResponseModel>> {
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
      .setPath('/v1/dubbing/{dubbing_id}/transcripts/{language_code}/format/{format_type}')
      .setRequestSchema(core.serialization.unknown())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: dubbingTranscriptsResponseModel,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([422])
      .addPathParam({
        key: 'dubbing_id',
        value: dubbingId,
      })
      .addPathParam({
        key: 'language_code',
        value: languageCode,
      })
      .addPathParam({
        key: 'format_type',
        value: formatType,
      })
      .build();
    return this.client.callWithRawResponse<ElevenLabs.DubbingTranscriptsResponseModel>(_request);
  }
}
