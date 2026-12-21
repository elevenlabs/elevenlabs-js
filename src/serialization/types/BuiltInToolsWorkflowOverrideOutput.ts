import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  builtInToolsWorkflowOverrideOutputRequest,
  builtInToolsWorkflowOverrideOutputResponse,
} from '../../api/types/BuiltInToolsWorkflowOverrideOutput';
import type { SystemToolConfigOutput } from './SystemToolConfigOutput';

export const BuiltInToolsWorkflowOverrideOutput: core.serialization.Schema<
  BuiltInToolsWorkflowOverrideOutput.Raw,
  ElevenLabs.BuiltInToolsWorkflowOverrideOutput
> = builtInToolsWorkflowOverrideOutputResponse;

export declare namespace BuiltInToolsWorkflowOverrideOutput {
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
