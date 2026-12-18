import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getLibraryVoicesResponseRequest,
  getLibraryVoicesResponseResponse,
} from '../../api/types/GetLibraryVoicesResponse';
import type { LibraryVoiceResponse } from './LibraryVoiceResponse';

export const GetLibraryVoicesResponse: core.serialization.Schema<
  GetLibraryVoicesResponse.Raw,
  ElevenLabs.GetLibraryVoicesResponse
> = getLibraryVoicesResponseResponse;

export declare namespace GetLibraryVoicesResponse {
  export interface Raw {
    voices: LibraryVoiceResponse.Raw[];
    has_more: boolean;
    total_count?: number | null;
    last_sort_id?: string | null;
  }
}
