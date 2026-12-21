import * as core from '../../core';

export interface AutoSyncInfo {
  /** Minimum frequency (in days) at which the document is refreshed. The actual interval may be shorter, never longer. */
  minimumFrequencyDays?: number;
  /** Whether to remove the document if the URL becomes unavailable */
  autoRemove?: boolean;
  /** Number of consecutive sync failures */
  consecFailures?: number;
  /** Unix timestamp for the next scheduled sync or None (in case of folders) */
  nextRefreshBy?: number;
}
/**
 * zurg schema for the AutoSyncInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const autoSyncInfo: core.serialization.Schema<any, AutoSyncInfo> = core.serialization.object(
  {
    minimumFrequencyDays: core.serialization.property(
      'minimum_frequency_days',
      core.serialization.number().optional(),
    ),
    autoRemove: core.serialization.property('auto_remove', core.serialization.boolean().optional()),
    consecFailures: core.serialization.property(
      'consec_failures',
      core.serialization.number().optional(),
    ),
    nextRefreshBy: core.serialization.property(
      'next_refresh_by',
      core.serialization.number().optional(),
    ),
  },
);
export const autoSyncInfoResponse = autoSyncInfo;
export const autoSyncInfoRequest = autoSyncInfo;
