import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { loadingState } from '../../api/types/LoadingState';

export const LoadingState: core.serialization.Schema<LoadingState.Raw, ElevenLabs.LoadingState> =
  loadingState;

export declare namespace LoadingState {
  export type Raw = 'loading';
}
