import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  analysisRunningTotalRequest,
  analysisRunningTotalResponse,
} from '../../api/types/AnalysisRunningTotal';

export const AnalysisRunningTotal: core.serialization.Schema<
  AnalysisRunningTotal.Raw,
  ElevenLabs.AnalysisRunningTotal
> = analysisRunningTotalResponse;

export declare namespace AnalysisRunningTotal {
  export interface Raw {
    price?: number | null;
    charge?: number | null;
    runs?: number | null;
    price_per_feature?: Record<string, number> | null;
    charge_per_feature?: Record<string, number> | null;
  }
}
