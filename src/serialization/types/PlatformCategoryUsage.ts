import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  platformCategoryUsageRequest,
  platformCategoryUsageResponse,
} from '../../api/types/PlatformCategoryUsage';

export const PlatformCategoryUsage: core.serialization.Schema<
  PlatformCategoryUsage.Raw,
  ElevenLabs.PlatformCategoryUsage
> = platformCategoryUsageResponse;

export declare namespace PlatformCategoryUsage {
  export interface Raw {
    credits?: number | null;
    price?: number | null;
    quantity?: number | null;
  }
}
