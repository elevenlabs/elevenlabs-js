import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  softTimeoutConfigRequest,
  softTimeoutConfigResponse,
} from '../../api/types/SoftTimeoutConfig';

export const SoftTimeoutConfig: core.serialization.Schema<
  SoftTimeoutConfig.Raw,
  ElevenLabs.SoftTimeoutConfig
> = softTimeoutConfigResponse;

export declare namespace SoftTimeoutConfig {
  export interface Raw {
    timeout_seconds?: number | null;
    message?: string | null;
    additional_soft_timeout_messages?: string[] | null;
    use_llm_generated_message?: boolean | null;
    randomize_fillers?: boolean | null;
    max_soft_timeouts_per_generation?: number | null;
    pause_after_filler?: boolean | null;
    llm_generated_message_prompt_override?: string | null;
    disable_until_first_user_message?: boolean | null;
  }
}
