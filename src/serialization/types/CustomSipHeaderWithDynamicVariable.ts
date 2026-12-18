import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  customSipHeaderWithDynamicVariableRequest,
  customSipHeaderWithDynamicVariableResponse,
} from '../../api/types/CustomSipHeaderWithDynamicVariable';
import type { CustomSipHeaderWithDynamicVariableType } from './CustomSipHeaderWithDynamicVariableType';

export const CustomSipHeaderWithDynamicVariable: core.serialization.Schema<
  CustomSipHeaderWithDynamicVariable.Raw,
  ElevenLabs.CustomSipHeaderWithDynamicVariable
> = customSipHeaderWithDynamicVariableResponse as unknown as core.serialization.Schema<
  CustomSipHeaderWithDynamicVariable.Raw,
  ElevenLabs.CustomSipHeaderWithDynamicVariable
>;

export declare namespace CustomSipHeaderWithDynamicVariable {
  export interface Raw {
    value: string;
    type: CustomSipHeaderWithDynamicVariableType.Raw;
    key: string;
  }
}
