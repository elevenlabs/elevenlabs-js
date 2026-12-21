import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  syncSlackRequestersResponseRequest,
  syncSlackRequestersResponseResponse,
} from '../../api/types/SyncSlackRequestersResponse';

export const SyncSlackRequestersResponse: core.serialization.Schema<
  SyncSlackRequestersResponse.Raw,
  ElevenLabs.SyncSlackRequestersResponse
> = syncSlackRequestersResponseResponse;

export declare namespace SyncSlackRequestersResponse {
  export interface Raw {
    created_count: number;
    existing_count: number;
    skipped_count: number;
  }
}
