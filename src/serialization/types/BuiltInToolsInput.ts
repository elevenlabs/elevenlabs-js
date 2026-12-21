import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  builtInToolsInputRequest,
  builtInToolsInputResponse,
} from '../../api/types/BuiltInToolsInput';
import type { SystemToolConfigInput } from './SystemToolConfigInput';

export const BuiltInToolsInput: core.serialization.Schema<
  BuiltInToolsInput.Raw,
  ElevenLabs.BuiltInToolsInput
> = builtInToolsInputResponse;

export declare namespace BuiltInToolsInput {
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
