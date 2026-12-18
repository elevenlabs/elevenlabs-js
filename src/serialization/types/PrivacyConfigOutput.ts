import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  privacyConfigOutputRequest,
  privacyConfigOutputResponse,
} from '../../api/types/PrivacyConfigOutput';
import type { ConversationHistoryRedactionConfig } from './ConversationHistoryRedactionConfig';
import type { UserMemorySettingsOutput } from './UserMemorySettingsOutput';

export const PrivacyConfigOutput: core.serialization.Schema<
  PrivacyConfigOutput.Raw,
  ElevenLabs.PrivacyConfigOutput
> = privacyConfigOutputResponse;

export declare namespace PrivacyConfigOutput {
  export interface Raw {
    record_voice?: boolean | null;
    retention_days?: number | null;
    delete_transcript_and_pii?: boolean | null;
    delete_audio?: boolean | null;
    apply_to_existing_conversations?: boolean | null;
    zero_retention_mode?: boolean | null;
    conversation_history_redaction?: ConversationHistoryRedactionConfig.Raw | null;
    user_memory?: UserMemorySettingsOutput.Raw | null;
  }
}
