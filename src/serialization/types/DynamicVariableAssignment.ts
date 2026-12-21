import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dynamicVariableAssignmentRequest,
  dynamicVariableAssignmentResponse,
} from '../../api/types/DynamicVariableAssignment';
import type { DynamicVariableAssignmentSource } from './DynamicVariableAssignmentSource';

export const DynamicVariableAssignment: core.serialization.Schema<
  DynamicVariableAssignment.Raw,
  ElevenLabs.DynamicVariableAssignment
> = dynamicVariableAssignmentResponse;

export declare namespace DynamicVariableAssignment {
  export interface Raw {
    source?: DynamicVariableAssignmentSource.Raw | null;
    dynamic_variable: string;
    value_path: string;
    sanitize?: boolean | null;
    preserve_native_type?: boolean | null;
  }
}
