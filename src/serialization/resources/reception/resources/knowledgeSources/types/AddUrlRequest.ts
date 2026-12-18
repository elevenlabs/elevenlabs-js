import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  addUrlRequestRequest,
  addUrlRequestResponse,
} from '../../../../../../api/resources/reception/resources/knowledgeSources/types/AddUrlRequest';

export const AddUrlRequest: core.serialization.Schema<
  AddUrlRequest.Raw,
  ElevenLabs.reception.knowledgeSources.AddUrlRequest
> = addUrlRequestResponse as unknown as core.serialization.Schema<
  AddUrlRequest.Raw,
  ElevenLabs.reception.knowledgeSources.AddUrlRequest
>;

export declare namespace AddUrlRequest {
  export interface Raw {
    url: string;
    crawl_entire_site?: boolean | null;
  }
}
