import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { platformUsageRequest, platformUsageResponse } from '../../api/types/PlatformUsage';
import type { PlatformCategoryUsage } from './PlatformCategoryUsage';

export const PlatformUsage: core.serialization.Schema<PlatformUsage.Raw, ElevenLabs.PlatformUsage> =
  platformUsageResponse;

export declare namespace PlatformUsage {
  export interface Raw {
    category_usage?: Record<string, PlatformCategoryUsage.Raw> | null;
  }
}
