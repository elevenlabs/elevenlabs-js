import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { baseTurnConfigRequest, baseTurnConfigResponse } from '../../api/types/BaseTurnConfig';
import type { SpellingPatience } from './SpellingPatience';
import type { TurnEagerness } from './TurnEagerness';
import type { TurnModel } from './TurnModel';

export const BaseTurnConfig: core.serialization.Schema<
  BaseTurnConfig.Raw,
  ElevenLabs.BaseTurnConfig
> = baseTurnConfigResponse;

export declare namespace BaseTurnConfig {
  export interface Raw {
    turn_timeout?: number | null;
    initial_wait_time?: number | null;
    silence_end_call_timeout?: number | null;
    turn_eagerness?: TurnEagerness.Raw | null;
    spelling_patience?: SpellingPatience.Raw | null;
    speculative_turn?: boolean | null;
    retranscribe_on_turn_timeout?: boolean | null;
    turn_model?: TurnModel.Raw | null;
    interruption_ignore_terms?: string[] | null;
    interruption_ignore_term_languages?: string[] | null;
    merge_with_default_ignore_terms?: boolean | null;
    transcribe_on_disabled_interruptions?: boolean | null;
  }
}
