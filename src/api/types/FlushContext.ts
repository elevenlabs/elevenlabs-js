import * as core from '../../core';

export interface FlushContext {
  contextId: string;
  text?: string;
  flush: boolean;
}
/**
 * zurg schema for the FlushContext model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const flushContext: core.serialization.Schema<any, FlushContext> = core.serialization.object(
  {
    contextId: core.serialization.property('context_id', core.serialization.string()),
    text: core.serialization.string().optional(),
    flush: core.serialization.boolean(),
  },
);
export const flushContextResponse = flushContext;
export const flushContextRequest = flushContext;
