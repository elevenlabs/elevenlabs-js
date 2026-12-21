import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteHistoryItemResponseRequest,
  deleteHistoryItemResponseResponse,
} from '../../api/types/DeleteHistoryItemResponse';

export const DeleteHistoryItemResponse: core.serialization.Schema<
  DeleteHistoryItemResponse.Raw,
  ElevenLabs.DeleteHistoryItemResponse
> = deleteHistoryItemResponseResponse;

export declare namespace DeleteHistoryItemResponse {
  export interface Raw {
    status: string;
  }
}
