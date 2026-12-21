import * as core from '../../core';

export const AssetTranscriptionStatus = {
  Processing: 'processing',
  Completed: 'completed',
  Failed: 'failed',
} as const;

export type AssetTranscriptionStatus =
  (typeof AssetTranscriptionStatus)[keyof typeof AssetTranscriptionStatus];

export const assetTranscriptionStatus: core.serialization.Schema<any, AssetTranscriptionStatus> =
  core.serialization.enum_(['processing', 'completed', 'failed']);
