import * as core from '../../core';

export interface CommittedTranscriptEntitiesEntitiesItem {
  /** The text that was identified as an entity. */
  text: string;
  /** The type of entity detected (e.g., 'credit_card', 'email_address', 'person_name'). */
  entityType: string;
  /** Start character position in the transcript text. */
  startChar: number;
  /** End character position in the transcript text. */
  endChar: number;
}
/**
 * zurg schema for the CommittedTranscriptEntitiesEntitiesItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const committedTranscriptEntitiesEntitiesItem: core.serialization.Schema<
  any,
  CommittedTranscriptEntitiesEntitiesItem
> = core.serialization.object({
  text: core.serialization.string(),
  entityType: core.serialization.property('entity_type', core.serialization.string()),
  startChar: core.serialization.property('start_char', core.serialization.number()),
  endChar: core.serialization.property('end_char', core.serialization.number()),
});
export const committedTranscriptEntitiesEntitiesItemResponse =
  committedTranscriptEntitiesEntitiesItem;
export const committedTranscriptEntitiesEntitiesItemRequest =
  committedTranscriptEntitiesEntitiesItem;
