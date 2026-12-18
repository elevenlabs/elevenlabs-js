import * as core from '../../core';

export interface RenderedUserMemoryFact {
  /** ID of the fact, to delete it on its own. */
  id: string;
  /** What the fact is about, e.g. `diet`. */
  attribute: string;
  /** The fact itself, e.g. `Is vegetarian.` */
  text: string;
  /** When it became true, or for an event when it happened. */
  validFrom?: string;
  /** When it stopped being true. */
  validTo?: string;
  /** When agents learned it. */
  learnedAtUnixSecs: number;
  /** When agents stopped believing it. Unset while still believed. */
  invalidatedAtUnixSecs?: number;
  /** How many times the user has said it. */
  referenceCount: number;
  /** The latest conversation in which the user said it. */
  lastSeenConversationId: string;
}
/**
 * zurg schema for the RenderedUserMemoryFact model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const renderedUserMemoryFact: core.serialization.Schema<any, RenderedUserMemoryFact> =
  core.serialization.object({
    id: core.serialization.string(),
    attribute: core.serialization.string(),
    text: core.serialization.string(),
    validFrom: core.serialization.property('valid_from', core.serialization.string().optional()),
    validTo: core.serialization.property('valid_to', core.serialization.string().optional()),
    learnedAtUnixSecs: core.serialization.property(
      'learned_at_unix_secs',
      core.serialization.number(),
    ),
    invalidatedAtUnixSecs: core.serialization.property(
      'invalidated_at_unix_secs',
      core.serialization.number().optional(),
    ),
    referenceCount: core.serialization.property('reference_count', core.serialization.number()),
    lastSeenConversationId: core.serialization.property(
      'last_seen_conversation_id',
      core.serialization.string(),
    ),
  });
export const renderedUserMemoryFactResponse = renderedUserMemoryFact;
export const renderedUserMemoryFactRequest = renderedUserMemoryFact;
