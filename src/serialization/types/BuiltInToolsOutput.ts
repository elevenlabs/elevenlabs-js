import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  builtInToolsOutputRequest,
  builtInToolsOutputResponse,
} from '../../api/types/BuiltInToolsOutput';
import type { SystemToolConfigOutput } from './SystemToolConfigOutput';

export const BuiltInToolsOutput: core.serialization.Schema<
  BuiltInToolsOutput.Raw,
  ElevenLabs.BuiltInToolsOutput
> = builtInToolsOutputResponse;

export declare namespace BuiltInToolsOutput {
  export interface Raw {
    transfer_to_agent?: SystemToolConfigOutput.Raw | null;
    update_state?: SystemToolConfigOutput.Raw | null;
    end_call?: SystemToolConfigOutput.Raw | null;
    language_detection?: SystemToolConfigOutput.Raw | null;
    transfer_to_number?: SystemToolConfigOutput.Raw | null;
    skip_turn?: SystemToolConfigOutput.Raw | null;
    play_keypad_touch_tone?: SystemToolConfigOutput.Raw | null;
    voicemail_detection?: SystemToolConfigOutput.Raw | null;
  }
}
