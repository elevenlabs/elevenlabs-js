import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  computedUsagePlatformLimitRequest,
  computedUsagePlatformLimitResponse,
} from '../../api/types/ComputedUsagePlatformLimit';

export const ComputedUsagePlatformLimit: core.serialization.Schema<
  ComputedUsagePlatformLimit.Raw,
  ElevenLabs.ComputedUsagePlatformLimit
> = computedUsagePlatformLimitResponse;

export declare namespace ComputedUsagePlatformLimit {
  export interface Raw {
    limit?: number | null;
  }
}
