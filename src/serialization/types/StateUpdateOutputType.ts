import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { stateUpdateOutputType } from '../../api/types/StateUpdateOutputType';

export const StateUpdateOutputType: core.serialization.Schema<
  StateUpdateOutputType.Raw,
  ElevenLabs.StateUpdateOutputType
> = stateUpdateOutputType;

export declare namespace StateUpdateOutputType {
  export type Raw = 'dynamic_variable';
}
