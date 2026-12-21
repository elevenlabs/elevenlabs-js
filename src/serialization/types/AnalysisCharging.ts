import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  analysisChargingRequest,
  analysisChargingResponse,
} from '../../api/types/AnalysisCharging';
import type { AnalysisRunSnapshot } from './AnalysisRunSnapshot';
import type { AnalysisRunningTotal } from './AnalysisRunningTotal';

export const AnalysisCharging: core.serialization.Schema<
  AnalysisCharging.Raw,
  ElevenLabs.AnalysisCharging
> = analysisChargingResponse;

export declare namespace AnalysisCharging {
  export interface Raw {
    total: AnalysisRunningTotal.Raw;
    last_run: AnalysisRunSnapshot.Raw;
  }
}
