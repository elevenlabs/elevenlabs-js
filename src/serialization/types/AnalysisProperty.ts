import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  analysisPropertyRequest,
  analysisPropertyResponse,
} from '../../api/types/AnalysisProperty';
import type { AllowedValues } from './AllowedValues';
import type { AnalysisPropertyConstantValue } from './AnalysisPropertyConstantValue';
import type { AnalysisPropertyType } from './AnalysisPropertyType';
import type { Llm } from './Llm';

export const AnalysisProperty: core.serialization.Schema<
  AnalysisProperty.Raw,
  ElevenLabs.AnalysisProperty
> = analysisPropertyResponse;

export declare namespace AnalysisProperty {
  export interface Raw {
    type: AnalysisPropertyType.Raw;
    description?: string | null;
    enum?: string[] | null;
    is_system_provided?: boolean | null;
    dynamic_variable?: string | null;
    allowed_values?: AllowedValues.Raw | null;
    allowed_values_dynamic_variable?: string | null;
    constant_value?: AnalysisPropertyConstantValue.Raw | null;
    is_omitted?: boolean | null;
    name?: string | null;
    llm?: Llm.Raw | null;
  }
}
