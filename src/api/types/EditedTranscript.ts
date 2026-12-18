import * as core from '../../core';

export interface EditedTranscript {
  messageType?: string;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
  /** The committed transcript text the edit instruction was applied to. */
  text: string;
  /** The edited transcript text. If no edits were made it will be identical to the `text` field. */
  editedText: string;
}
/**
 * zurg schema for the EditedTranscript model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const editedTranscript: core.serialization.Schema<any, EditedTranscript> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.string().optional(),
    ),
    channelIndex: core.serialization.property(
      'channel_index',
      core.serialization.number().optional(),
    ),
    text: core.serialization.string(),
    editedText: core.serialization.property('edited_text', core.serialization.string()),
  });
export const editedTranscriptResponse = editedTranscript;
export const editedTranscriptRequest = editedTranscript;
