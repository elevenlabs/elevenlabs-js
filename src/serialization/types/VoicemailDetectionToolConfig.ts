import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  voicemailDetectionToolConfigRequest,
  voicemailDetectionToolConfigResponse,
} from '../../api/types/VoicemailDetectionToolConfig';

export const VoicemailDetectionToolConfig: core.serialization.Schema<
  VoicemailDetectionToolConfig.Raw,
  ElevenLabs.VoicemailDetectionToolConfig
> = voicemailDetectionToolConfigResponse;

export declare namespace VoicemailDetectionToolConfig {
  export interface Raw {
    voicemail_message?: string | null;
    follow_up_tool_id?: string | null;
  }
}
