import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  analysisRunSnapshotRequest,
  analysisRunSnapshotResponse,
} from '../../api/types/AnalysisRunSnapshot';

export const AnalysisRunSnapshot: core.serialization.Schema<
  AnalysisRunSnapshot.Raw,
  ElevenLabs.AnalysisRunSnapshot
> = analysisRunSnapshotResponse;

export declare namespace AnalysisRunSnapshot {
  export interface Raw {
    price?: number | null;
    charge?: number | null;
    price_per_feature?: Record<string, number> | null;
    charge_per_feature?: Record<string, number> | null;
  }
}
