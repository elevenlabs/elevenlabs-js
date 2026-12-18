import * as core from '../../core';
import {
  ConversationHistoryRedactionConfig,
  conversationHistoryRedactionConfig,
} from './ConversationHistoryRedactionConfig';
import { UserMemorySettingsOutput, userMemorySettingsOutput } from './UserMemorySettingsOutput';

export interface PrivacyConfigOutput {
  /** Whether to record the conversation */
  recordVoice?: boolean;
  /** The number of days to retain the conversation. -1 indicates there is no retention limit */
  retentionDays?: number;
  /** Whether to delete the transcript and PII */
  deleteTranscriptAndPii?: boolean;
  /** Whether to delete the audio */
  deleteAudio?: boolean;
  /** Whether to apply the privacy settings to existing conversations */
  applyToExistingConversations?: boolean;
  /** Whether to enable zero retention mode - no PII data is stored */
  zeroRetentionMode?: boolean;
  conversationHistoryRedaction?: ConversationHistoryRedactionConfig;
  /** Whether an agent remembers its end users, and how much of it it carries. */
  userMemory?: UserMemorySettingsOutput;
}
/**
 * zurg schema for the PrivacyConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const privacyConfigOutput: core.serialization.Schema<any, PrivacyConfigOutput> =
  core.serialization.object({
    recordVoice: core.serialization.property(
      'record_voice',
      core.serialization.boolean().optional(),
    ),
    retentionDays: core.serialization.property(
      'retention_days',
      core.serialization.number().optional(),
    ),
    deleteTranscriptAndPii: core.serialization.property(
      'delete_transcript_and_pii',
      core.serialization.boolean().optional(),
    ),
    deleteAudio: core.serialization.property(
      'delete_audio',
      core.serialization.boolean().optional(),
    ),
    applyToExistingConversations: core.serialization.property(
      'apply_to_existing_conversations',
      core.serialization.boolean().optional(),
    ),
    zeroRetentionMode: core.serialization.property(
      'zero_retention_mode',
      core.serialization.boolean().optional(),
    ),
    conversationHistoryRedaction: core.serialization.property(
      'conversation_history_redaction',
      core.serialization.lazy(() => conversationHistoryRedactionConfig).optional(),
    ),
    userMemory: core.serialization.property(
      'user_memory',
      core.serialization.lazy(() => userMemorySettingsOutput).optional(),
    ),
  });
export const privacyConfigOutputResponse = privacyConfigOutput;
export const privacyConfigOutputRequest = privacyConfigOutput;
