import * as core from '../../core';

export interface CloseContext {
  contextId: string;
  closeContext: boolean;
}
/**
 * zurg schema for the CloseContext model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const closeContext: core.serialization.Schema<any, CloseContext> = core.serialization.object(
  {
    contextId: core.serialization.property('context_id', core.serialization.string()),
    closeContext: core.serialization.property('close_context', core.serialization.boolean()),
  },
);
export const closeContextResponse = closeContext;
export const closeContextRequest = closeContext;
