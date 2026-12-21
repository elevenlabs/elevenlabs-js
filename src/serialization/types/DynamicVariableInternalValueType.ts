import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const DynamicVariableInternalValueType: core.serialization.Schema<
  DynamicVariableInternalValueType.Raw,
  ElevenLabs.DynamicVariableInternalValueType
> = core.serialization.unknown();

export declare namespace DynamicVariableInternalValueType {
  export type Raw = unknown;
}
