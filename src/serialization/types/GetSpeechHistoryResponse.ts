import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getSpeechHistoryResponseRequest,
  getSpeechHistoryResponseResponse,
} from '../../api/types/GetSpeechHistoryResponse';
import type { SpeechHistoryItemResponse } from './SpeechHistoryItemResponse';

export const GetSpeechHistoryResponse: core.serialization.Schema<
  GetSpeechHistoryResponse.Raw,
  ElevenLabs.GetSpeechHistoryResponse
> = getSpeechHistoryResponseResponse;

export declare namespace GetSpeechHistoryResponse {
  export interface Raw {
    history: SpeechHistoryItemResponse.Raw[];
    last_history_item_id?: string | null;
    has_more: boolean;
    scanned_until?: number | null;
  }
}
