import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { analysisPropertyType } from '../../api/types/AnalysisPropertyType';

export const AnalysisPropertyType: core.serialization.Schema<
  AnalysisPropertyType.Raw,
  ElevenLabs.AnalysisPropertyType
> = analysisPropertyType;

export declare namespace AnalysisPropertyType {
  export type Raw = 'boolean' | 'string' | 'integer' | 'number';
}
