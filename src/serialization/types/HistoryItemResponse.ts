import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  historyItemResponseRequest,
  historyItemResponseResponse,
} from '../../api/types/HistoryItemResponse';

export const HistoryItemResponse: core.serialization.Schema<
  HistoryItemResponse.Raw,
  ElevenLabs.HistoryItemResponse
> = historyItemResponseResponse;

export declare namespace HistoryItemResponse {
  export interface Raw {
    state?: unknown | null;
    voice_category?: unknown | null;
  }
}
