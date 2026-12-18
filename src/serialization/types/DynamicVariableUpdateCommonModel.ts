import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dynamicVariableUpdateCommonModelRequest,
  dynamicVariableUpdateCommonModelResponse,
} from '../../api/types/DynamicVariableUpdateCommonModel';

export const DynamicVariableUpdateCommonModel: core.serialization.Schema<
  DynamicVariableUpdateCommonModel.Raw,
  ElevenLabs.DynamicVariableUpdateCommonModel
> = dynamicVariableUpdateCommonModelResponse;

export declare namespace DynamicVariableUpdateCommonModel {
  export interface Raw {
    variable_name: string;
    old_value: string | null;
    new_value: string;
    updated_at: number;
    tool_name: string;
    tool_request_id: string;
  }
}
