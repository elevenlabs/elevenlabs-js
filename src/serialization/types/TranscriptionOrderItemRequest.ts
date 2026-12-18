import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transcriptionOrderItemRequestRequest,
  transcriptionOrderItemRequestResponse,
} from '../../api/types/TranscriptionOrderItemRequest';
import type { MediaId } from '../../api/types/MediaId';

export const TranscriptionOrderItemRequest: core.serialization.Schema<
  TranscriptionOrderItemRequest.Raw,
  ElevenLabs.TranscriptionOrderItemRequest
> = transcriptionOrderItemRequestResponse;

export declare namespace TranscriptionOrderItemRequest {
  export interface Raw {
    media_ids: MediaId[];
    source_language: string;
    verbatim?: boolean | null;
    instructions?: string | null;
  }
}
