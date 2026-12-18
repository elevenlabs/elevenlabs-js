import * as core from '../../core';
import { StoredUsagePlatformLimit, storedUsagePlatformLimit } from './StoredUsagePlatformLimit';
import {
  ComputedUsagePlatformLimit,
  computedUsagePlatformLimit,
} from './ComputedUsagePlatformLimit';

/**
 * Unified container for all platform limits.

Can be used by:
- Billing groups (WorkspaceGroupDBModel.platform_limits)
- Child workspaces (SubscriptionDBModel.platform_limits)
- API keys (XiApiKeyMetadataDBModel.platform_limits)

All fields are required when platform_limits exists. Use limit=None for unlimited.
 */
export interface PlatformLimits {
  /** Platform limit with usage stored in Firestore. Example: credit usage tracked in Firestore. */
  credits?: StoredUsagePlatformLimit;
  /** Platform limit with usage computed externally. Example: PVCs use the count_owned_pro_voices_in_billing_group function to compute the usage. */
  pvc?: ComputedUsagePlatformLimit;
  /** Platform limit with usage computed externally. Example: PVCs use the count_owned_pro_voices_in_billing_group function to compute the usage. */
  concurrency?: ComputedUsagePlatformLimit;
  /** Platform limit with usage computed externally. Example: PVCs use the count_owned_pro_voices_in_billing_group function to compute the usage. */
  dubbingConcurrency?: ComputedUsagePlatformLimit;
  /** Platform limit with usage computed externally. Example: PVCs use the count_owned_pro_voices_in_billing_group function to compute the usage. */
  musicConcurrency?: ComputedUsagePlatformLimit;
}
/**
 * zurg schema for the PlatformLimits model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const platformLimits: core.serialization.Schema<any, PlatformLimits> =
  core.serialization.object({
    credits: core.serialization.lazy(() => storedUsagePlatformLimit).optional(),
    pvc: core.serialization.lazy(() => computedUsagePlatformLimit).optional(),
    concurrency: core.serialization.lazy(() => computedUsagePlatformLimit).optional(),
    dubbingConcurrency: core.serialization.property(
      'dubbing_concurrency',
      core.serialization.lazy(() => computedUsagePlatformLimit).optional(),
    ),
    musicConcurrency: core.serialization.property(
      'music_concurrency',
      core.serialization.lazy(() => computedUsagePlatformLimit).optional(),
    ),
  });
export const platformLimitsResponse = platformLimits;
export const platformLimitsRequest = platformLimits;
