import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { failureState } from '../../api/types/FailureState';

export const FailureState: core.serialization.Schema<FailureState.Raw, ElevenLabs.FailureState> =
  failureState;

export declare namespace FailureState {
  export type Raw = 'failure';
}
