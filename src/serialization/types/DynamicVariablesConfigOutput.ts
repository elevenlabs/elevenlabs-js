import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const DynamicVariablesConfigOutput: core.serialization.Schema<
  DynamicVariablesConfigOutput.Raw,
  ElevenLabs.DynamicVariablesConfigOutput
> = core.serialization.unknown();

export declare namespace DynamicVariablesConfigOutput {
  export type Raw = unknown;
}
