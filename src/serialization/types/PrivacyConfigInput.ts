import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  privacyConfigInputRequest,
  privacyConfigInputResponse,
} from '../../api/types/PrivacyConfigInput';
import type { ConversationHistoryRedactionConfig } from './ConversationHistoryRedactionConfig';
import type { UserMemorySettingsInput } from './UserMemorySettingsInput';

export const PrivacyConfigInput: core.serialization.Schema<
  PrivacyConfigInput.Raw,
  ElevenLabs.PrivacyConfigInput
> = privacyConfigInputResponse;

export declare namespace PrivacyConfigInput {
  export interface Raw {
    record_voice?: boolean | null;
    retention_days?: number | null;
    delete_transcript_and_pii?: boolean | null;
    delete_audio?: boolean | null;
    apply_to_existing_conversations?: boolean | null;
    zero_retention_mode?: boolean | null;
    conversation_history_redaction?: ConversationHistoryRedactionConfig.Raw | null;
    user_memory?: UserMemorySettingsInput.Raw | null;
  }
}
