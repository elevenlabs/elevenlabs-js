import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  finalAudioForTurnMultiRequest,
  finalAudioForTurnMultiResponse,
} from '../../api/types/FinalAudioForTurnMulti';

export const FinalAudioForTurnMulti: core.serialization.Schema<
  FinalAudioForTurnMulti.Raw,
  ElevenLabs.FinalAudioForTurnMulti
> = finalAudioForTurnMultiResponse;

export declare namespace FinalAudioForTurnMulti {
  export interface Raw {
    is_final_audio_for_turn?: boolean | null;
    context_id?: string | null;
  }
}
