import * as core from '../../core';
import {
  EditedTranscriptResponseKind,
  editedTranscriptResponseKind,
} from './EditedTranscriptResponseKind';

/**
 * A transcript produced by the optional transcript edit (text only, untimed).
 */
export interface EditedTranscriptResponse {
  kind: 'transcript';
  /** The edited transcript text. */
  text: string;
  /** The edited transcript text. Same value as `text`; matches the `edited_text` field of the realtime `edited_transcript` event. */
  editedText?: string;
}
/**
 * zurg schema for the EditedTranscriptResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const editedTranscriptResponse: core.serialization.Schema<any, EditedTranscriptResponse> =
  core.serialization.object({
    text: core.serialization.string(),
    editedText: core.serialization.property('edited_text', core.serialization.string().optional()),
  }) as unknown as core.serialization.Schema<any, EditedTranscriptResponse>;
export const editedTranscriptResponseResponse = editedTranscriptResponse;
export const editedTranscriptResponseRequest = editedTranscriptResponse;
