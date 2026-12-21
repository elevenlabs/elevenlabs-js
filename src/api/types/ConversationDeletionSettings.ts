import * as core from '../../core';

export interface ConversationDeletionSettings {
  deletionTimeUnixSecs?: number;
  deletedLogsAtTimeUnixSecs?: number;
  deletedAudioAtTimeUnixSecs?: number;
  deletedTranscriptAtTimeUnixSecs?: number;
  deleteTranscriptAndPii?: boolean;
  deleteAudio?: boolean;
}
/**
 * zurg schema for the ConversationDeletionSettings model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationDeletionSettings: core.serialization.Schema<
  any,
  ConversationDeletionSettings
> = core.serialization.object({
  deletionTimeUnixSecs: core.serialization.property(
    'deletion_time_unix_secs',
    core.serialization.number().optional(),
  ),
  deletedLogsAtTimeUnixSecs: core.serialization.property(
    'deleted_logs_at_time_unix_secs',
    core.serialization.number().optional(),
  ),
  deletedAudioAtTimeUnixSecs: core.serialization.property(
    'deleted_audio_at_time_unix_secs',
    core.serialization.number().optional(),
  ),
  deletedTranscriptAtTimeUnixSecs: core.serialization.property(
    'deleted_transcript_at_time_unix_secs',
    core.serialization.number().optional(),
  ),
  deleteTranscriptAndPii: core.serialization.property(
    'delete_transcript_and_pii',
    core.serialization.boolean().optional(),
  ),
  deleteAudio: core.serialization.property('delete_audio', core.serialization.boolean().optional()),
});
export const conversationDeletionSettingsResponse = conversationDeletionSettings;
export const conversationDeletionSettingsRequest = conversationDeletionSettings;
