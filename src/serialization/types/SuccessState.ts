import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { successState } from '../../api/types/SuccessState';

export const SuccessState: core.serialization.Schema<SuccessState.Raw, ElevenLabs.SuccessState> =
  successState;

export declare namespace SuccessState {
  export type Raw = 'success';
}
