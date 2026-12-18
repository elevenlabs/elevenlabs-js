import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  analysisPropertyConstantValueRequest,
  analysisPropertyConstantValueResponse,
} from '../../api/types/AnalysisPropertyConstantValue';

export const AnalysisPropertyConstantValue: core.serialization.Schema<
  AnalysisPropertyConstantValue.Raw,
  ElevenLabs.AnalysisPropertyConstantValue
> = analysisPropertyConstantValueResponse;

export declare namespace AnalysisPropertyConstantValue {
  export type Raw = string | number | number | boolean;
}
