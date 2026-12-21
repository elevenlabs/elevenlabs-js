import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  assetTranscriptionRequest,
  assetTranscriptionResponse,
} from '../../api/types/AssetTranscription';
import type { AssetTranscriptionData } from './AssetTranscriptionData';
import type { AssetTranscriptionStatus } from './AssetTranscriptionStatus';

export const AssetTranscription: core.serialization.Schema<
  AssetTranscription.Raw,
  ElevenLabs.AssetTranscription
> = assetTranscriptionResponse;

export declare namespace AssetTranscription {
  export interface Raw {
    status: AssetTranscriptionStatus.Raw;
    data: AssetTranscriptionData.Raw | null;
    updated_at_ms?: number | null;
  }
}
