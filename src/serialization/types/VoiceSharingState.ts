import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { voiceSharingState } from '../../api/types/VoiceSharingState';

export const VoiceSharingState: core.serialization.Schema<
  VoiceSharingState.Raw,
  ElevenLabs.VoiceSharingState
> = voiceSharingState;

export declare namespace VoiceSharingState {
  export type Raw = 'enabled' | 'disabled' | 'copied' | 'copied_disabled';
}
