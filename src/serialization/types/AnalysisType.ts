import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { analysisType } from '../../api/types/AnalysisType';

export const AnalysisType: core.serialization.Schema<AnalysisType.Raw, ElevenLabs.AnalysisType> =
  analysisType;

export declare namespace AnalysisType {
  export type Raw = 'evaluation_criteria' | 'data_collection';
}
