import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  storedUsagePlatformLimitRequest,
  storedUsagePlatformLimitResponse,
} from '../../api/types/StoredUsagePlatformLimit';

export const StoredUsagePlatformLimit: core.serialization.Schema<
  StoredUsagePlatformLimit.Raw,
  ElevenLabs.StoredUsagePlatformLimit
> = storedUsagePlatformLimitResponse;

export declare namespace StoredUsagePlatformLimit {
  export interface Raw {
    limit?: number | null;
    usage?: number | null;
  }
}
