import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speechHistoryItemResponseRequest,
  speechHistoryItemResponseResponse,
} from '../../api/types/SpeechHistoryItemResponse';
import type { DialogueInputResponseModel } from './DialogueInputResponseModel';
import type { HistoryAlignmentsResponseModel } from './HistoryAlignmentsResponseModel';
import type { SpeechHistoryItemResponseSource } from './SpeechHistoryItemResponseSource';
import type { SpeechHistoryItemResponseVoiceCategory } from './SpeechHistoryItemResponseVoiceCategory';

export const SpeechHistoryItemResponse: core.serialization.Schema<
  SpeechHistoryItemResponse.Raw,
  ElevenLabs.SpeechHistoryItemResponse
> = speechHistoryItemResponseResponse;

export declare namespace SpeechHistoryItemResponse {
  export interface Raw {
    history_item_id: string;
    request_id?: string | null;
    voice_id?: string | null;
    model_id?: string | null;
    voice_name?: string | null;
    voice_category?: SpeechHistoryItemResponseVoiceCategory.Raw | null;
    text?: string | null;
    date_unix: number;
    character_count_change_from: number;
    character_count_change_to: number;
    content_type: string;
    state?: unknown | null;
    settings?: Record<string, unknown> | null;
    share_link_id?: string | null;
    source?: SpeechHistoryItemResponseSource.Raw | null;
    alignments?: HistoryAlignmentsResponseModel.Raw | null;
    dialogue?: DialogueInputResponseModel.Raw[] | null;
    output_format?: string | null;
  }
}
