import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { analysisScope } from '../../api/types/AnalysisScope';

export const AnalysisScope: core.serialization.Schema<AnalysisScope.Raw, ElevenLabs.AnalysisScope> =
  analysisScope;

export declare namespace AnalysisScope {
  export type Raw = 'conversation' | 'agent';
}
