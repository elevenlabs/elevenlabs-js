import * as core from '../../core';
import { AssetTranscriptionStatus, assetTranscriptionStatus } from './AssetTranscriptionStatus';
import { AssetTranscriptionData, assetTranscriptionData } from './AssetTranscriptionData';

export interface AssetTranscription {
  status: AssetTranscriptionStatus;
  data?: AssetTranscriptionData;
  updatedAtMs?: number;
}
/**
 * zurg schema for the AssetTranscription model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const assetTranscription: core.serialization.Schema<any, AssetTranscription> =
  core.serialization.object({
    status: core.serialization.lazy(() => assetTranscriptionStatus),
    data: core.serialization.lazy(() => assetTranscriptionData).optional(),
    updatedAtMs: core.serialization.property(
      'updated_at_ms',
      core.serialization.number().optional(),
    ),
  });
export const assetTranscriptionResponse = assetTranscription;
export const assetTranscriptionRequest = assetTranscription;
