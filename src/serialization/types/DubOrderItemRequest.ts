import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubOrderItemRequestRequest,
  dubOrderItemRequestResponse,
} from '../../api/types/DubOrderItemRequest';
import type { MediaId } from '../../api/types/MediaId';

export const DubOrderItemRequest: core.serialization.Schema<
  DubOrderItemRequest.Raw,
  ElevenLabs.DubOrderItemRequest
> = dubOrderItemRequestResponse;

export declare namespace DubOrderItemRequest {
  export interface Raw {
    media_id: MediaId;
    source_language: string;
    destination_languages: string[];
    include_captions: boolean;
    include_source_captions: boolean;
    instructions?: string | null;
    captions_sdh?: boolean | null;
  }
}
