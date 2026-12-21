import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { stateUpdateInputType } from '../../api/types/StateUpdateInputType';

export const StateUpdateInputType: core.serialization.Schema<
  StateUpdateInputType.Raw,
  ElevenLabs.StateUpdateInputType
> = stateUpdateInputType;

export declare namespace StateUpdateInputType {
  export type Raw = 'dynamic_variable';
}
