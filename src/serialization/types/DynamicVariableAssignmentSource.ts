import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dynamicVariableAssignmentSource } from '../../api/types/DynamicVariableAssignmentSource';

export const DynamicVariableAssignmentSource: core.serialization.Schema<
  DynamicVariableAssignmentSource.Raw,
  ElevenLabs.DynamicVariableAssignmentSource
> = dynamicVariableAssignmentSource;

export declare namespace DynamicVariableAssignmentSource {
  export type Raw = 'response';
}
