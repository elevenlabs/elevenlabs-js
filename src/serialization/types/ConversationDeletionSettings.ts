import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationDeletionSettingsRequest,
  conversationDeletionSettingsResponse,
} from '../../api/types/ConversationDeletionSettings';

export const ConversationDeletionSettings: core.serialization.Schema<
  ConversationDeletionSettings.Raw,
  ElevenLabs.ConversationDeletionSettings
> = conversationDeletionSettingsResponse;

export declare namespace ConversationDeletionSettings {
  export interface Raw {
    deletion_time_unix_secs?: number | null;
    deleted_logs_at_time_unix_secs?: number | null;
    deleted_audio_at_time_unix_secs?: number | null;
    deleted_transcript_at_time_unix_secs?: number | null;
    delete_transcript_and_pii?: boolean | null;
    delete_audio?: boolean | null;
  }
}
