import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { assetTranscriptionStatus } from '../../api/types/AssetTranscriptionStatus';

export const AssetTranscriptionStatus: core.serialization.Schema<
  AssetTranscriptionStatus.Raw,
  ElevenLabs.AssetTranscriptionStatus
> = assetTranscriptionStatus;

export declare namespace AssetTranscriptionStatus {
  export type Raw = 'processing' | 'completed' | 'failed';
}
