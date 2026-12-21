import * as core from '../../core';

export interface ContextUsageContextUsageEvent {
  eventId: number;
  /** Identifier of the LLM whose context window is reported. */
  model: string;
  /** Prompt size of the turn's last LLM generation in provider tokens (uncached input plus cache reads and writes). */
  contextTokens: number;
  /** The model's maximum context window size in tokens. */
  contextLimitTokens: number;
}
/**
 * zurg schema for the ContextUsageContextUsageEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const contextUsageContextUsageEvent: core.serialization.Schema<
  any,
  ContextUsageContextUsageEvent
> = core.serialization.object({
  eventId: core.serialization.property('event_id', core.serialization.number()),
  model: core.serialization.string(),
  contextTokens: core.serialization.property('context_tokens', core.serialization.number()),
  contextLimitTokens: core.serialization.property(
    'context_limit_tokens',
    core.serialization.number(),
  ),
});
export const contextUsageContextUsageEventResponse = contextUsageContextUsageEvent;
export const contextUsageContextUsageEventRequest = contextUsageContextUsageEvent;
