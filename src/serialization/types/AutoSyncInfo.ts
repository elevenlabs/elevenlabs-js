import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { autoSyncInfoRequest, autoSyncInfoResponse } from '../../api/types/AutoSyncInfo';

export const AutoSyncInfo: core.serialization.Schema<AutoSyncInfo.Raw, ElevenLabs.AutoSyncInfo> =
  autoSyncInfoResponse;

export declare namespace AutoSyncInfo {
  export interface Raw {
    minimum_frequency_days?: number | null;
    auto_remove?: boolean | null;
    consec_failures?: number | null;
    next_refresh_by?: number | null;
  }
}
