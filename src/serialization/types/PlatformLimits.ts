import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { platformLimitsRequest, platformLimitsResponse } from '../../api/types/PlatformLimits';
import type { ComputedUsagePlatformLimit } from './ComputedUsagePlatformLimit';
import type { StoredUsagePlatformLimit } from './StoredUsagePlatformLimit';

export const PlatformLimits: core.serialization.Schema<
  PlatformLimits.Raw,
  ElevenLabs.PlatformLimits
> = platformLimitsResponse;

export declare namespace PlatformLimits {
  export interface Raw {
    credits?: StoredUsagePlatformLimit.Raw | null;
    pvc?: ComputedUsagePlatformLimit.Raw | null;
    concurrency?: ComputedUsagePlatformLimit.Raw | null;
    dubbing_concurrency?: ComputedUsagePlatformLimit.Raw | null;
    music_concurrency?: ComputedUsagePlatformLimit.Raw | null;
  }
}
