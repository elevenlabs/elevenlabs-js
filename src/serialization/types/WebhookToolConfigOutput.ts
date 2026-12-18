import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  webhookToolConfigOutputRequest,
  webhookToolConfigOutputResponse,
} from '../../api/types/WebhookToolConfigOutput';
import type { DynamicVariableAssignment } from './DynamicVariableAssignment';
import type { DynamicVariablesConfig } from './DynamicVariablesConfig';
import type { LargeResultHandling } from './LargeResultHandling';
import type { PreToolSpeechMode } from './PreToolSpeechMode';
import type { ToolCallSoundBehavior } from './ToolCallSoundBehavior';
import type { ToolCallSoundType } from './ToolCallSoundType';
import type { ToolErrorHandlingMode } from './ToolErrorHandlingMode';
import type { ToolExecutionMode } from './ToolExecutionMode';
import type { ToolInterruptionMode } from './ToolInterruptionMode';
import type { WebhookToolApiSchemaConfigOutput } from './WebhookToolApiSchemaConfigOutput';

export const WebhookToolConfigOutput: core.serialization.Schema<
  WebhookToolConfigOutput.Raw,
  ElevenLabs.WebhookToolConfigOutput
> = webhookToolConfigOutputResponse;

export declare namespace WebhookToolConfigOutput {
  export interface Raw {
    name: string;
    description: string;
    response_timeout_secs?: number | null;
    disable_interruptions?: boolean | null;
    interruption_mode?: ToolInterruptionMode.Raw | null;
    force_pre_tool_speech?: boolean | null;
    pre_tool_speech?: PreToolSpeechMode.Raw | null;
    assignments?: DynamicVariableAssignment.Raw[] | null;
    tool_call_sound?: ToolCallSoundType.Raw | null;
    tool_call_sound_behavior?: ToolCallSoundBehavior.Raw | null;
    tool_error_handling_mode?: ToolErrorHandlingMode.Raw | null;
    large_result_handling?: LargeResultHandling.Raw | null;
    dynamic_variables?: DynamicVariablesConfig.Raw | null;
    execution_mode?: ToolExecutionMode.Raw | null;
    api_schema: WebhookToolApiSchemaConfigOutput.Raw;
    follow_redirects?: boolean | null;
    follow_redirects_allowed_domains?: string[] | null;
  }
}
