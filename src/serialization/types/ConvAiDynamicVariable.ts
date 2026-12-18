import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  convAiDynamicVariableRequest,
  convAiDynamicVariableResponse,
} from '../../api/types/ConvAiDynamicVariable';

export const ConvAiDynamicVariable: core.serialization.Schema<
  ConvAiDynamicVariable.Raw,
  ElevenLabs.ConvAiDynamicVariable
> = convAiDynamicVariableResponse;

export declare namespace ConvAiDynamicVariable {
  export interface Raw {
    variable_name: string;
  }
}
