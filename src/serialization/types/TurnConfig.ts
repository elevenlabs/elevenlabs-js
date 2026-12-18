import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { turnConfigRequest, turnConfigResponse } from '../../api/types/TurnConfig';
import type { SoftTimeoutConfig } from './SoftTimeoutConfig';
import type { SpellingPatience } from './SpellingPatience';
import type { TurnEagerness } from './TurnEagerness';
import type { TurnModel } from './TurnModel';

export const TurnConfig: core.serialization.Schema<TurnConfig.Raw, ElevenLabs.TurnConfig> =
  turnConfigResponse;

export declare namespace TurnConfig {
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
    soft_timeout_config?: SoftTimeoutConfig.Raw | null;
    noisy_environment_detection?: boolean | null;
    noisy_environment_message?: string | null;
  }
}
