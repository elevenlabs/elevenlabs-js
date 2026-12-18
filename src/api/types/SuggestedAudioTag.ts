import * as core from '../../core';

export interface SuggestedAudioTag {
  /** Audio tag to use (for best performance, 1-2 words, e.g., 'happy', 'excited') */
  tag: string;
  /** Optional description of when to use this tag */
  description?: string;
}
/**
 * zurg schema for the SuggestedAudioTag model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const suggestedAudioTag: core.serialization.Schema<any, SuggestedAudioTag> =
  core.serialization.object({
    tag: core.serialization.string(),
    description: core.serialization.string().optional(),
  });
export const suggestedAudioTagResponse = suggestedAudioTag;
export const suggestedAudioTagRequest = suggestedAudioTag;
