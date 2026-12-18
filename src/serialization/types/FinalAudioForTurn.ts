import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  finalAudioForTurnRequest,
  finalAudioForTurnResponse,
} from '../../api/types/FinalAudioForTurn';

export const FinalAudioForTurn: core.serialization.Schema<
  FinalAudioForTurn.Raw,
  ElevenLabs.FinalAudioForTurn
> = finalAudioForTurnResponse;

export declare namespace FinalAudioForTurn {
  export interface Raw {
    is_final_audio_for_turn?: boolean | null;
  }
}
