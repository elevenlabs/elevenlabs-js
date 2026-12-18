import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { customSipHeaderWithDynamicVariableType } from '../../api/types/CustomSipHeaderWithDynamicVariableType';

export const CustomSipHeaderWithDynamicVariableType: core.serialization.Schema<
  CustomSipHeaderWithDynamicVariableType.Raw,
  ElevenLabs.CustomSipHeaderWithDynamicVariableType
> = customSipHeaderWithDynamicVariableType;

export declare namespace CustomSipHeaderWithDynamicVariableType {
  export type Raw = 'dynamic';
}
