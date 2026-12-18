import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  builtInToolsWorkflowOverrideInputRequest,
  builtInToolsWorkflowOverrideInputResponse,
} from '../../api/types/BuiltInToolsWorkflowOverrideInput';
import type { SystemToolConfigInput } from './SystemToolConfigInput';

export const BuiltInToolsWorkflowOverrideInput: core.serialization.Schema<
  BuiltInToolsWorkflowOverrideInput.Raw,
  ElevenLabs.BuiltInToolsWorkflowOverrideInput
> = builtInToolsWorkflowOverrideInputResponse;

export declare namespace BuiltInToolsWorkflowOverrideInput {
  export interface Raw {
    transfer_to_agent?: SystemToolConfigInput.Raw | null;
    update_state?: SystemToolConfigInput.Raw | null;
    end_call?: SystemToolConfigInput.Raw | null;
    language_detection?: SystemToolConfigInput.Raw | null;
    transfer_to_number?: SystemToolConfigInput.Raw | null;
    skip_turn?: SystemToolConfigInput.Raw | null;
    play_keypad_touch_tone?: SystemToolConfigInput.Raw | null;
    voicemail_detection?: SystemToolConfigInput.Raw | null;
  }
}
