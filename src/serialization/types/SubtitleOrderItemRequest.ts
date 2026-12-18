import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitleOrderItemRequestRequest,
  subtitleOrderItemRequestResponse,
} from '../../api/types/SubtitleOrderItemRequest';
import type { CueOptionsRequest } from './CueOptionsRequest';
import type { MediaId } from '../../api/types/MediaId';

export const SubtitleOrderItemRequest: core.serialization.Schema<
  SubtitleOrderItemRequest.Raw,
  ElevenLabs.SubtitleOrderItemRequest
> = subtitleOrderItemRequestResponse;

export declare namespace SubtitleOrderItemRequest {
  export interface Raw {
    media_ids: MediaId[];
    source_language: string;
    destination_languages: string[];
    cue_options?: CueOptionsRequest.Raw | null;
    sdh?: boolean | null;
    instructions?: string | null;
  }
}
